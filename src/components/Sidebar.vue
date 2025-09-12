<template>
  <div :class="['agnostic-sidebar', { 'show': isOpen }]">
    <div class="agnostic-menu-container">
      <nav class="agnostic-menu-body">
        
        <div v-if="loading" class="text-center py-3">
          <div class="br-loading small"></div>
          <p class="text-sm">Carregando menu...</p>
        </div>
        
        <ul v-else class="agnostic-menu-list">
          <li role="none">
            <router-link to="/" class="agnostic-menu-item" :class="{ 'active': route.path === '/' }">
              <i class="fas fa-home"></i>
              <span class="content">Início</span>
            </router-link>
          </li>
          
          <li v-for="capitulo in navigationStructure" :key="capitulo.id" role="none">
            <a
              href="#"
              :class="['agnostic-menu-item', { 'is-open': capitulo.isOpen }, { 'active': !route.params.secaoId && (route.params.id === capitulo.id || route.params.capituloId === capitulo.id) }]"
              role="menuitem"
              @click.prevent="handleMenuClick(capitulo, `/capitulo/${capitulo.id}`)"
            >
              <i :class="[capitulo.icone]"></i>
              <span class="content">{{ capitulo.titulo }}</span>
              <i v-if="capitulo.children && capitulo.children.length > 0" :class="['fas', capitulo.isOpen ? 'fa-chevron-up' : 'fa-chevron-down', 'agnostic-arrow-icon']"></i>
            </a>
            
            <ul v-if="capitulo.children && capitulo.children.length > 0 && capitulo.isOpen" class="agnostic-submenu">
              <li v-for="secao in capitulo.children" :key="secao.id" role="none">
                <a
                  v-if="secao.children && secao.children.length > 0"
                  href="#"
                  :class="['agnostic-menu-item', { 'is-open': secao.isOpen }, { 'active': !route.params.pontoId && route.params.secaoId === secao.id }]"
                  role="menuitem"
                  @click.prevent="handleMenuClick(secao, `/capitulo/${capitulo.id}/${secao.id}`)"
                >
                  <i :class="[secao.icone]"></i>
                  <span class="content">{{ secao.titulo }}</span>
                  <i :class="['fas', secao.isOpen ? 'fa-chevron-up' : 'fa-chevron-down', 'agnostic-arrow-icon']"></i>
                </a>
                <router-link
                  v-else
                  :to="`/capitulo/${capitulo.id}/${secao.id}`"
                  class="agnostic-menu-item"
                  :class="{ 'active': route.params.secaoId === secao.id }"
                >
                  <i :class="[secao.icone]"></i>
                  <span class="content">{{ secao.titulo }}</span>
                </router-link>
                
                <ul v-if="secao.children && secao.children.length > 0 && secao.isOpen" class="agnostic-submenu">
                  <li v-for="ponto in secao.children" :key="ponto.id" role="none">
                    <router-link
                      :to="`/capitulo/${capitulo.id}/${secao.id}/${ponto.id}`"
                      class="agnostic-menu-item"
                      :class="{ 'active': route.params.pontoId === ponto.id }"
                    >
                      <i :class="[ponto.icone || 'fas fa-circle']"></i>
                      <span class="content">{{ ponto.titulo }}</span>
                    </router-link>
                  </li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
        
        <ul class="agnostic-menu-list pt-3">
          <li role="none"> 
            <router-link class="agnostic-menu-item" to="/ajuda" role="menuitem">
              <i class="fas fa-question-circle"></i>
              <span class="content">Ajuda</span>
            </router-link> 
          </li>
          <li role="none"> 
            <router-link class="agnostic-menu-item" to="/dicionario" role="menuitem">
              <i class="fas fa-book"></i>
              <span class="content">Dicionário de termos</span>
            </router-link> 
          </li>
          <li role="none"> 
            <router-link class="agnostic-menu-item" to="/regras" role="menuitem">
              <i class="fas fa-file-alt"></i>
              <span class="content">Regras de uso</span>
            </router-link> 
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getNavigationStructure, loadGuiaData } from '../services/dataService'

const props = defineProps({ isOpen: Boolean })
const route = useRoute()
const router = useRouter()

const navigationStructure = ref([])
const loading = ref(true)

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
  const chapterId = route.params.id || route.params.capituloId;
  const secaoId = route.params.secaoId;

  navigationStructure.value.forEach(capitulo => {
    const isChapterActive = capitulo.id === chapterId;
    if (isChapterActive) {
      capitulo.isOpen = true;
      capitulo.children?.forEach(secao => {
        const isSecaoActive = secao.id === secaoId;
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

onMounted(loadNavigationData);
</script>

<style scoped>
.agnostic-sidebar {
  /* Assuming it's a column in a flex/grid layout */
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
}
.agnostic-menu-container, .agnostic-menu-body {
  height: 100%;
}
.agnostic-menu-list {
  list-style: none;
  padding-left: 0;
  margin: 0;
}

/* Menu Item Styling */
.agnostic-menu-item {
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  text-decoration: none;
  color: #333;
  transition: background-color 0.2s ease;
  cursor: pointer;
  border-left: 4px solid transparent;
}

.agnostic-menu-item:hover {
  background-color: #f0f0f0;
}

.agnostic-menu-item.active {
  background-color: #e9ecef;
  font-weight: 600;
  color: #005c91;
  border-left-color: #005c91;
}

/* Icons */
.agnostic-menu-item i {
  margin-right: 0.75rem;
  width: 20px;
  text-align: center;
}
.agnostic-arrow-icon {
  margin-left: auto;
  transition: transform 0.2s ease;
}
.is-open > .agnostic-arrow-icon {
  /* This might not work directly on the <a> tag, depends on structure */
}

/* Submenu Styling */
.agnostic-submenu {
  list-style: none;
  padding-left: 0;
  margin-left: 0;
  background-color: #f8f9fa;
  overflow: hidden;
}

.agnostic-submenu .agnostic-menu-item {
  padding-left: 1.5rem; /* Indent level 2 */
}

.agnostic-submenu .agnostic-submenu .agnostic-menu-item {
  padding-left: 2.5rem; /* Indent level 3 */
}

.pt-3 {
  padding-top: 1rem;
}

/* Mobile responsiveness - basic example */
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
  }
}
</style>