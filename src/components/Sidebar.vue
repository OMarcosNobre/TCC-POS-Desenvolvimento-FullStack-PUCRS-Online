<template>
    <div :class="['agnostic-sidebar', { 'show': isOpen, 'sticky-disabled': !shouldSticky }]">
      <div class="agnostic-menu-container">
        <nav class="agnostic-menu-body">

          <div v-if="loading" class="text-center py-3">
            <div class="br-loading small"></div>
            <p class="text-sm">Carregando menu...</p>
          </div>

          <ul v-else class="agnostic-menu-list">
            <li role="none">
              <router-link to="/" class="agnostic-menu-item" :class="{ 'active': route.path === '/' }" @click="onMenuItemClick">
                <!-- <i class="fas fa-home"></i> -->
                <span class="content">Início</span>
              </router-link>
            </li>

            <li v-for="capitulo in navigationStructure" :key="capitulo.id" role="none">
              <a href="#"
                :class="['agnostic-menu-item', { 'is-open': capitulo.isOpen }, { 'active': !route.params.secaoSlug && route.params.capituloSlug === capitulo.slug }]"
                role="menuitem" @click.prevent="handleMenuClick(capitulo, `/${capitulo.slug}`)">
                <!-- <i :class="[capitulo.icone]"></i> -->
                <span class="content">{{ capitulo.titulo }}</span>
                <i v-if="capitulo.children && capitulo.children.length > 0"
                  :class="['fas', capitulo.isOpen ? 'fa-chevron-up' : 'fa-chevron-down', 'agnostic-arrow-icon']"></i>
              </a>

              <ul v-if="capitulo.children && capitulo.children.length > 0 && capitulo.isOpen"
                class="agnostic-submenu mb-0">
                <li v-for="secao in capitulo.children" :key="secao.id" role="none">
                  <a v-if="secao.children && secao.children.length > 0" href="#"
                    :class="['agnostic-menu-item', { 'is-open': secao.isOpen }, { 'active': !route.params.pontoSlug && route.params.secaoSlug === secao.slug }]"
                    role="menuitem" @click.prevent="handleMenuClick(secao, `/${capitulo.slug}/${secao.slug}`)">
                    <!-- <i :class="[secao.icone]"></i> -->
                    <span class="content">{{ secao.titulo }}</span>
                    <i :class="['fas', secao.isOpen ? 'fa-chevron-up' : 'fa-chevron-down', 'agnostic-arrow-icon']"></i>
                  </a>
                  <router-link v-else :to="`/${capitulo.slug}/${secao.slug}`" class="agnostic-menu-item"
                    :class="{ 'active': route.params.secaoSlug === secao.slug }" @click="onMenuItemClick">
                    <!-- <i :class="[secao.icone]"></i> -->
                    <span class="content">{{ secao.titulo }}</span>
                  </router-link>

                  <ul v-if="secao.children && secao.children.length > 0 && secao.isOpen" class="agnostic-submenu mb-0">
                    <li v-for="ponto in secao.children" :key="ponto.id" role="none">
                      <router-link :to="`/${capitulo.slug}/${secao.slug}/${ponto.slug}`" class="agnostic-menu-item"
                        :class="{ 'active': route.params.pontoSlug === ponto.slug }" @click="onMenuItemClick">
                        <!-- <i :class="[ponto.icone || 'fas fa-circle']"></i> -->
                        <span class="content">{{ ponto.titulo }}</span>
                      </router-link>
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>

          <!-- <ul class="agnostic-menu-list pt-3">
            <li role="none">
              <router-link class="agnostic-menu-item" to="/ajuda" role="menuitem" @click="onMenuItemClick">
                <i class="fas fa-question-circle"></i>
                <span class="content">Ajuda</span>
              </router-link>
            </li>
            <li role="none">
              <router-link class="agnostic-menu-item" to="/dicionario" role="menuitem" @click="onMenuItemClick">
                <i class="fas fa-book"></i>
                <span class="content">Dicionário de termos</span>
              </router-link>
            </li>
            <li role="none">
              <router-link class="agnostic-menu-item" to="/regras" role="menuitem" @click="onMenuItemClick">
                <i class="fas fa-file-alt"></i>
                <span class="content">Regras de uso</span>
              </router-link>
            </li>
          </ul> -->
        </nav>
      </div>
    </div>
</template>

<script setup>
import { ref, onMounted, watch, nextTick, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getNavigationStructure, loadGuiaData } from '../services/dataService'

const props = defineProps({ isOpen: Boolean })
const emit = defineEmits(['menu-item-clicked'])
const route = useRoute()
const router = useRouter()

const onMenuItemClick = () => {
  emit('menu-item-clicked')
}

const navigationStructure = ref([])
const loading = ref(true)
const shouldSticky = ref(true)

const loadNavigationData = async () => {
  try {
    loading.value = true
    await loadGuiaData()
    const structure = getNavigationStructure()
    navigationStructure.value = structure.map(capitulo => ({
      ...capitulo,
      isOpen: false,
      children: capitulo.children?.map(secao => ({
        ...secao,
        isOpen: false,
        children: secao.children || []
      })) || []
    }))
  } catch (error) {
    console.error('Erro ao carregar navegação:', error)
  } finally {
    loading.value = false
  }
}

const closeAllChildren = (item) => {
  if (!item.children) return;
  item.children.forEach(child => {
    child.isOpen = false;
    if (child.children) {
      closeAllChildren(child);
    }
  });
};

const handleMenuClick = (clickedItem, path) => {
  onMenuItemClick();
  if (clickedItem.isOpen) {
    if (route.path !== path) {
      router.push(path);
    }
    return;
  }

  let siblings = [];
  if (navigationStructure.value.includes(clickedItem)) {
    siblings = navigationStructure.value;
  } else {
    for (const capitulo of navigationStructure.value) {
      if (capitulo.children?.includes(clickedItem)) {
        siblings = capitulo.children;
        break;
      }
    }
  }

  siblings.forEach(item => {
    if (item !== clickedItem) {
      item.isOpen = false;
      closeAllChildren(item);
    }
  });

  clickedItem.isOpen = true;

  nextTick(() => {
    if (route.path !== path) {
      router.push(path);
    }
  });

};

watch(() => route.path, () => {
  const { capituloSlug, secaoSlug } = route.params;

  navigationStructure.value.forEach(capitulo => {
    const isChapterActive = capitulo.slug === capituloSlug;
    if (isChapterActive) {
      capitulo.isOpen = true;
      capitulo.children?.forEach(secao => {
        const isSecaoActive = secao.slug === secaoSlug;
        secao.isOpen = isSecaoActive;
        if (!isSecaoActive) {
          closeAllChildren(secao);
        }
      });
    } else {
      capitulo.isOpen = false;
      closeAllChildren(capitulo);
    }
  });
}, { immediate: true });

// Função simples para verificar se deve aplicar sticky
const checkStickyBehavior = () => {
  nextTick(() => {
    const sidebar = document.querySelector('.agnostic-sidebar');
    const bodyMain = document.querySelector('#body-main');
    
    if (!sidebar || !bodyMain) return;
    
    const sidebarHeight = sidebar.scrollHeight;
    const bodyMainHeight = bodyMain.scrollHeight;
    
    // Se a altura do sidebar for menor que a altura do conteúdo principal,
    // não precisa de sticky pois não vai sobrepor o footer
    // shouldSticky.value = sidebarHeight > bodyMainHeight;
    const availableHeight = window.innerHeight - headerHeight - footerHeight;
    shouldSticky.value = sidebarHeight > availableHeight;
  });
};

// Verifica o comportamento sticky quando a navegação carrega
watch(() => navigationStructure.value, () => {
  nextTick(() => {
    checkStickyBehavior();
  });
}, { deep: true });

onMounted(() => {
  loadNavigationData();
  // Verifica após um pequeno delay para garantir que o DOM esteja renderizado
  setTimeout(checkStickyBehavior, 100);
});
</script>

<style scoped>

.agnostic-sidebar {
  position: sticky;
  top: var(--header-height);
  height: auto;
  max-height: calc(100vh - var(--header-height) - 1px);
  /*max-height: calc(100vh - var(--header-height) - 160px);*/
  overflow-y: auto;
  background-color: var(--bg-pure-white);
}

/* Previne que o sidebar suba quando o conteúdo é curto */
.agnostic-sidebar.sticky-disabled {
  position: static;
  max-height: none;
}

.agnostic-sidebar:has(.agnostic-menu-list:not(:empty)) {
  align-self: flex-start;
}

.agnostic-menu-container,
.agnostic-menu-body {
  height: 100%;
}

.agnostic-menu-list {
  list-style: none;
  padding-left: 0;
  margin: 0;
}

.agnostic-menu-item {
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  text-decoration: none;
  color: var(--color-sus-default);
  transition: background-color 0.2s ease;
  cursor: pointer;
  /*border-left: 4px solid transparent;*/
  /*background-color: var( --blue-button-color-text);*/
  min-height: 62px;
  border: 1px solid var(--border-dark);
  /*margin: 1px 3px 0px 3px;*/
  /*box-shadow: 0 1px 0 0 var(--color-sus-shadow);*/
}

.agnostic-menu-item:hover {
  background-color: var(--color-sus-hover);
  color: var(--color-sus-default);
  transition: transform 0.3s ease-in-out;
}

.agnostic-menu-item.active {
  font-weight: 600;
  background-color: var(--color-sus-default);
  color: var(--blue-button-color-text);
  transition: transform 0.3s ease-in-out;
}

.agnostic-menu-item.is-open {
  font-weight: 600;
  background-color: var(--blue-button-color-isopen);
  color: var(--blue-button-color-text);

}

.agnostic-menu-item i {
  margin-right: 0.75rem;
  width: 20px;
  text-align: center;
}

.agnostic-arrow-icon {
  margin-left: auto;
  transition: transform 0.2s ease;
}

.agnostic-submenu {
  list-style: none;
  padding-left: 0;
  margin-left: 0;
  background-color: var(--color-sus-submenu);
  overflow: hidden;
  color: var(--color-sus-default);
  transition: transform 0.3s ease-in-out;
}

.agnostic-submenu.active.is-open {
  background-color: var(--color-sus-default);
  font-weight: 600;
  color: var(--blue-button-color-text);
}

.agnostic-submenu.is-open {
  font-weight: 600;
  background-color: var(--blue-button-color-isopen);
  color: var(--blue-button-color-text);
}


.agnostic-submenu .agnostic-menu-item {
  padding-left: 1.5rem;
  /*background-color: var(--color-sus-submenu);*/
  /*color: var(--color-sus-default);*/
}

.agnostic-submenu .agnostic-menu-item.active.is-open {
  padding-left: 1.5rem;
  font-weight: 600;
  background-color: var(--color-sus-default);
  color: var(--blue-button-color-text);
}

.agnostic-submenu .agnostic-menu-item.is-open {
  padding-left: 1.5rem;
  font-weight: 600;
  background-color: var(--blue-button-color-isopen);
  color: var(--blue-button-color-text);
}


.agnostic-submenu .agnostic-submenu .agnostic-menu-item {
  padding-left: 2.5rem;
  /*color: var(--color-sus-default);*/
}

.pt-3 {
  padding-top: 1rem;
}

@media (max-width: 992px) {
  .agnostic-sidebar {
    position: fixed;
    top: 0;
    left: 0;
    width: 280px;
    transform: translateX(-100%);
    transition: transform 0.3s ease-in-out;
    background-color: #fff;
    z-index: 1040;
  }

  .agnostic-sidebar.show {
    transform: translateX(0);
    transition: cubic-bezier(0.075, 0.82, 0.165, 1);
  }
}

@media (max-width: 1279.98px) {
  .agnostic-sidebar {
    display: none;
  }

  .agnostic-sidebar.show {
    display: block;
    position: fixed;
    overflow-y: auto;
    top: 116px;
    left: 0;
    z-index: 9999;
    height: 100vh;
    max-height: calc(100vh - 120px);
    width: 100%;
    transition: cubic-bezier(0.075, 0.82, 0.165, 1);
    background-color: var(--bg-pure-white);

  }
}

</style>
