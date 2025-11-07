<template>
    <div :class="['agnostic-sidebar', { 'show': isOpen, 'sticky-disabled': !shouldSticky }]">
      <div class="agnostic-menu-container">
        <nav class="agnostic-menu-body">

          <div v-if="loading" class="sidebar-loading">
            <SkeletonLoader type="menu" :lines="8" />
          </div>

          <ul v-else class="agnostic-menu-list">
            <!-- Botão de fechar menu (apenas mobile) -->
            <li v-if="isMobile" role="none">
              <a href="#" class="agnostic-menu-item " @click.prevent="onMenuItemClick">
                <i class="fas fa-times"></i>
                <span class="content">{{ capaTitle }}</span>
              </a>
            </li>
            
            <li role="none">
              <router-link to="/" class="agnostic-menu-item" :class="{ 'active': route.path === '/' }" @click="onMenuItemClick">
                <!-- <i class="fas fa-home"></i> -->
                <span class="content">Início</span>
              </router-link>
            </li>

            <li v-for="capitulo in navigationStructure" :key="capitulo.id" role="none">
              <!-- Botão Desktop (≥1280px) - comportamento atual -->
              <!-- Capítulo com hiperlink: renderizar link nativo -->
              <a v-if="!isMobile && capitulo.hiperlink"
                :href="capitulo.hiperlink"
                class="agnostic-menu-item"
                role="menuitem" @click="onMenuItemClick">
                <span class="content">{{ capitulo.titulo }}</span>
                <i v-if="capitulo.children && capitulo.children.length > 0"
                  :class="['fas', capitulo.isOpen ? 'fa-chevron-up' : 'fa-chevron-down', 'agnostic-arrow-icon']"></i>
              </a>
              <!-- Capítulo sem hiperlink: comportamento original -->
              <a v-else-if="!isMobile"
                href="#"
                :class="['agnostic-menu-item', { 'is-open': capitulo.isOpen }, { 'active': !route.params.secaoSlug && route.params.capituloSlug === capitulo.slug }]"
                role="menuitem" @click.prevent="handleMenuClick(capitulo, `/${capitulo.slug}`)">
                <span class="content">{{ capitulo.titulo }}</span>
                <i v-if="capitulo.children && capitulo.children.length > 0"
                  :class="['fas', capitulo.isOpen ? 'fa-chevron-up' : 'fa-chevron-down', 'agnostic-arrow-icon']"></i>
              </a>

              <!-- Botões Mobile (<1280px) -->
              <div v-else class="mobile-buttons-container">
                <!-- Capítulo com hiperlink: renderizar link nativo -->
                <a v-if="capitulo.hiperlink"
                  :href="capitulo.hiperlink"
                  class="agnostic-menu-item"
                  role="menuitem" @click="onMenuItemClick">
                  <span class="content">{{ capitulo.titulo }}</span>
                  <i v-if="capitulo.children && capitulo.children.length > 0"
                    :class="['fas', capitulo.isOpen ? 'fa-chevron-up' : 'fa-chevron-down', 'agnostic-arrow-icon']"></i>
                </a>
                <!-- Botão único: Mostrar conteúdo interno (sem hiperlink) -->
                <a v-else-if="capitulo.children && capitulo.children.length > 0"
                  href="#"
                  :class="['agnostic-menu-item', { 'is-open': capitulo.isOpen }]"
                  role="menuitem" @click.prevent="toggleContent(capitulo)">
                  <span class="content">{{ capitulo.titulo }}</span>
                  <i :class="['fas', capitulo.isOpen ? 'fa-chevron-up' : 'fa-chevron-down', 'agnostic-arrow-icon']"></i>
                </a>
                
                <!-- Para capítulos sem filhos, manter comportamento normal -->
                <a v-else
                  href="#"
                  :class="['agnostic-menu-item', { 'active': !route.params.secaoSlug && route.params.capituloSlug === capitulo.slug }]"
                  role="menuitem" @click.prevent="navigateToPage(`/${capitulo.slug}`)">
                  <span class="content">{{ capitulo.titulo }}</span>
                </a>
              </div>

              <ul v-if="capitulo.children && capitulo.children.length > 0 && capitulo.isOpen"
                class="agnostic-submenu mb-0">
                
                <!-- Botão de navegação para o capítulo (dentro do accordion) -->
                <li v-if="isMobile" role="none">
                  <router-link :to="`/${capitulo.slug}`" class="agnostic-menu-item"
                    :class="{ 'active': !route.params.secaoSlug && route.params.capituloSlug === capitulo.slug }"
                    @click="onMenuItemClick">
                    <span class="content">{{ capitulo.titulo }}</span>
                    <!-- <i class="fas fa-external-link-alt agnostic-arrow-icon"></i> -->
                  </router-link>
                </li>
                
                <li v-for="secao in capitulo.children" :key="secao.id" role="none">
                  <!-- Seção com hiperlink: renderizar link nativo -->
                  <a v-if="secao.hiperlink"
                    :href="secao.hiperlink"
                    class="agnostic-menu-item"
                    role="menuitem" @click="onMenuItemClick">
                    <!-- <i :class="[secao.icone]"></i> -->
                    <span class="content">{{ secao.titulo }}</span>
                    <i v-if="secao.children && secao.children.length > 0"
                      :class="['fas', secao.isOpen ? 'fa-chevron-up' : 'fa-chevron-down', 'agnostic-arrow-icon']"></i>
                  </a>
                  <!-- Seção com filhos: comportamento de toggle em mobile, navegação em desktop -->
                  <a v-else-if="secao.children && secao.children.length > 0" href="#"
                    :class="['agnostic-menu-item', { 'is-open': secao.isOpen }, { 'active': !route.params.pontoSlug && route.params.secaoSlug === secao.slug }]"
                    role="menuitem" @click.prevent="isMobile ? toggleContent(secao) : handleMenuClick(secao, `/${capitulo.slug}/${secao.slug}`)">
                    <!-- <i :class="[secao.icone]"></i> -->
                    <span class="content">{{ secao.titulo }}</span>
                    <i :class="['fas', secao.isOpen ? 'fa-chevron-up' : 'fa-chevron-down', 'agnostic-arrow-icon']"></i>
                  </a>
                  <!-- Seção sem filhos: navega normalmente -->
                  <router-link v-else :to="`/${capitulo.slug}/${secao.slug}`" class="agnostic-menu-item"
                    :class="{ 'active': route.params.secaoSlug === secao.slug }" @click="onMenuItemClick">
                    <!-- <i :class="[secao.icone]"></i> -->
                    <span class="content">{{ secao.titulo }}</span>
                  </router-link>

                  <ul v-if="secao.children && secao.children.length > 0 && secao.isOpen" class="agnostic-submenu mb-0">
                    
                    <!-- Botão de navegação para a seção (dentro do accordion) -->
                    <li v-if="isMobile" role="none">
                      <router-link :to="`/${capitulo.slug}/${secao.slug}`" class="agnostic-menu-item"
                        :class="{ 'active': !route.params.pontoSlug && route.params.secaoSlug === secao.slug }"
                        @click="onMenuItemClick">
                        <span class="content">{{ secao.titulo }}</span>
                        <!-- <i class="fas fa-external-link-alt agnostic-arrow-icon"></i> -->
                      </router-link>
                    </li>
                    
                    <li v-for="ponto in secao.children" :key="ponto.id" role="none">
                      <!-- Ponto com hiperlink: renderizar link nativo -->
                      <a v-if="ponto.hiperlink"
                        :href="ponto.hiperlink"
                        class="agnostic-menu-item"
                        role="menuitem" @click="onMenuItemClick">
                        <!-- <i :class="[ponto.icone || 'fas fa-circle']"></i> -->
                        <span class="content">{{ ponto.titulo }}</span>
                      </a>
                      <!-- Ponto sem hiperlink: navega normalmente -->
                      <router-link v-else :to="`/${capitulo.slug}/${secao.slug}/${ponto.slug}`" class="agnostic-menu-item"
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
import { getNavigationStructure, loadGuiaData, getCapaData } from '../services/dataService'
import SkeletonLoader from './SkeletonLoader.vue'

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
const isMobile = ref(window.innerWidth < 1280)
const capaTitle = ref('Guia de Mudanças Climáticas')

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
    
    // Carregar título da capa
    const capaData = getCapaData()
    capaTitle.value = capaData?.titulo || 'Guia de Mudanças Climáticas'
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

// Função para toggle apenas do conteúdo (mobile)
const toggleContent = (clickedItem) => {
  // Fechar apenas itens do mesmo nível (irmãos)
  if (navigationStructure.value.includes(clickedItem)) {
    // É um capítulo - fechar outros capítulos
    navigationStructure.value.forEach(item => {
      if (item !== clickedItem && item.isOpen) {
        item.isOpen = false;
        closeAllChildren(item);
      }
    });
  } else {
    // É uma seção - fechar outras seções do mesmo capítulo
    for (const capitulo of navigationStructure.value) {
      if (capitulo.children?.includes(clickedItem)) {
        capitulo.children.forEach(secao => {
          if (secao !== clickedItem && secao.isOpen) {
            secao.isOpen = false;
            closeAllChildren(secao);
          }
        });
        break;
      }
    }
  }
  
  // Alternar o estado do item clicado
  clickedItem.isOpen = !clickedItem.isOpen;
};

// Função para navegar para página (mobile)
const navigateToPage = (path) => {
  onMenuItemClick();
  if (route.path !== path) {
    router.push(path);
  }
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

// Função para calcular quanto do footer está visível
const updateFooterVisibleHeight = () => {
  const footer = document.querySelector('#br-footer');
  if (!footer) return 0;
  
  const footerRect = footer.getBoundingClientRect();
  const viewportHeight = window.innerHeight;
  
  // Se o footer está completamente fora da viewport, altura visível = 0
  if (footerRect.top >= viewportHeight) return 0;
  
  // Se o footer está completamente dentro da viewport, altura visível = altura do footer
  if (footerRect.bottom <= viewportHeight) return footerRect.height;
  
  // Se o footer está parcialmente visível, calcular quanto está visível
  const visibleHeight = viewportHeight - footerRect.top;
  return Math.max(0, visibleHeight);
};

// Função simplificada para sticky - sempre ativo
const checkStickyBehavior = () => {
  nextTick(() => {
    // Sticky sempre ativo - lógica simplificada
    shouldSticky.value = true;
    
    // Adicionar listener para scroll para atualizar dinamicamente
    window.addEventListener('scroll', () => {
      // Forçar recálculo do header-height durante scroll
      const event = new Event('resize');
      window.dispatchEvent(event);
      
      // Atualizar altura do footer visível
      const footerVisibleHeight = updateFooterVisibleHeight();
      document.documentElement.style.setProperty('--footer-visible-height', `${footerVisibleHeight}px`);
    });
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
  
  // Adicionar listener para redimensionamento
  window.addEventListener('resize', () => {
    isMobile.value = window.innerWidth < 1280;
  });
});

onUnmounted(() => {
  // Remover listener ao desmontar
  window.removeEventListener('resize', () => {
    isMobile.value = window.innerWidth < 1280;
  });
});
</script>

<style scoped>

.agnostic-sidebar {
  position: sticky;
  top: var(--header-height);
  /* top: calc(16px + var(--header-height)); */
  height: auto;
  max-height: calc(100vh - var(--header-height) - var(--footer-visible-height, 0px) - 32px);
  overflow-y: auto;
  background-color: var(--bg-pure-white);
  /* Largura fixa para telas maiores - corrige problema de largura inconsistente */
  width: 100%;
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
  padding-left: 2.5rem;
  /*background-color: var(--color-sus-submenu);*/
  /*color: var(--color-sus-default);*/
  gap: 4px;
}

.agnostic-submenu .agnostic-menu-item.active.is-open {
  padding-left: 2.5rem;
  font-weight: 600;
  background-color: var(--color-sus-default);
  color: var(--blue-button-color-text);
}

.agnostic-submenu .agnostic-menu-item.is-open {

  font-weight: 600;
  background-color: var(--blue-button-color-isopen);
  color: var(--blue-button-color-text);
}


.agnostic-submenu .agnostic-submenu .agnostic-menu-item {
  padding-left: 4rem;
  /*color: var(--color-sus-default);*/
}

.pt-3 {
  padding-top: 1rem;
}

/* Estilos para os botões mobile */
.mobile-buttons-container {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

/* Estilos para o botão de fechar menu */
.close-menu-btn {
  background-color: var(--color-danger-light);
  color: var(--color-danger);
  font-weight: 600;
  border-bottom: 2px solid var(--color-danger);
}

.close-menu-btn:hover {
  background-color: var(--color-danger);
  color: white;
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

@media (min-width: 1280px) {
  .agnostic-sidebar {
    /* Largura fixa para telas maiores - corrige problema de largura inconsistente */
    width: 300px;
    min-width: 300px;
    max-width: 300px;
    flex: 0 0 300px;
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
    top: 0px;
    left: 0;
    z-index: 9999;
    height: 100vh;
    max-height: calc(100vh - 0px);
    width: 100%;
    transition: cubic-bezier(0.075, 0.82, 0.165, 1);
    background-color: var(--bg-pure-white);

  }
}

</style>
