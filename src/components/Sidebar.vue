<template>
  <div id="sidebar-menu" :class="['sidebar-menu', 'navbar-sticky', 'col-lg-3', 'col-12', 'p-0', { 'show': isOpen }]">
    <div class="br-menu push">
      <nav class="menu-body" role="navigation" aria-label="Menu principal">
        
        <!-- Loading state -->
        <div v-if="loading" class="text-center py-3">
          <div class="br-loading small"></div>
          <p class="text-sm">Carregando menu...</p>
        </div>
        
        <ul v-else id="menu-site-primary" class="menu-folder" role="menubar">
          <li v-for="(item, index) in menuItems" :key="index" role="none">
            <component
              :is="item.hasSubmenu ? 'div' : 'router-link'"
              :to="item.hasSubmenu ? undefined : item.link"
              :class="['menu-item', { 'active': !item.hasSubmenu && route.path === item.link, 'is-open': item.hasSubmenu && item.isOpen }]"
              role="menuitem"
              :aria-current="!item.hasSubmenu && route.path === item.link ? 'page' : null"
              :aria-haspopup="item.hasSubmenu ? 'true' : null"
              :aria-expanded="item.hasSubmenu ? item.isOpen.toString() : null"
              @click="item.hasSubmenu ? toggleSubmenu(item) : null"
            >
              <span class="content">{{ item.label }}</span>
              <i v-if="item.hasSubmenu" :class="['fas', item.isOpen ? 'fa-chevron-up' : 'fa-chevron-down', 'arrow-icon']"></i>
            </component>
            <ul v-if="item.hasSubmenu" :style="{ display: item.isOpen ? 'block' : 'none' }" class="submenu" role="menu" :aria-label="'Submenu de ' + item.label">
              <li v-for="(subItem, subIndex) in item.children" :key="subIndex" role="none">
                <component
                  :is="subItem.hasSubmenu ? 'div' : 'router-link'"
                  :to="subItem.hasSubmenu ? undefined : subItem.link"
                  :class="['menu-item', { 'active': !subItem.hasSubmenu && route.path === subItem.link, 'is-open': subItem.hasSubmenu && subItem.isOpen }]"
                  role="menuitem"
                  :aria-haspopup="subItem.hasSubmenu ? 'true' : null"
                  :aria-expanded="subItem.hasSubmenu ? subItem.isOpen.toString() : null"
                  @click="subItem.hasSubmenu ? toggleSubmenu(subItem) : null"
                >
                  <span class="content">{{ subItem.label }}</span>
                  <i v-if="subItem.hasSubmenu" :class="['fas', subItem.isOpen ? 'fa-chevron-up' : 'fa-chevron-down', 'arrow-icon']"></i>
                </component>
                <ul v-if="subItem.hasSubmenu" :style="{ display: subItem.isOpen ? 'block !important' : 'none' }" class="submenu" :aria-label="'Submenu de ' + subItem.label">
                  <li v-for="(subSubItem, subSubIndex) in subItem.children" :key="subSubIndex" role="none">
                    <router-link class="menu-item pn-3" :to="subSubItem.link" role="menuitem" :class="{ 'active': route.path === subSubItem.link }">
                      <span class="content">{{ subSubItem.label }}</span>
                    </router-link>
                  </li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
        <ul id="menu-site-secundary" class="menu-body pt-3" role="menubar">
          <li role="none"> <router-link class="menu-item" to="/ajuda" role="menuitem" aria-haspopup="true"
              aria-expanded="false"> <span class="content">Ajuda</span> </router-link> </li>
          <li role="none"> <router-link class="menu-item" to="/dicionario" role="menuitem"> <span
                class="content">Dicionário de termos</span> </router-link> </li>
          <li role="none"> <router-link class="menu-item" to="/regras" role="menuitem"> <span
                class="content">Regras de uso</span> </router-link> </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';

const props = defineProps({ isOpen: Boolean });
const router = useRouter();
const route = useRoute();

import { dataService } from '../services/dataService';

const menuItems = ref([]);
const loading = ref(true);

const loadMenuData = async () => {
  try {
    // Força recarregamento para pegar atualizações do JSON
    await dataService.reloadData();
    const menuData = await dataService.getMenuItems();
    menuItems.value = menuData.map(item => ({
      ...item,
      isOpen: false
    }));
  } catch (error) {
    console.error('Erro ao carregar menu:', error);
    // Fallback para menu básico caso ocorra erro
    menuItems.value = [
      {
        label: 'Início',
        link: '/',
        hasSubmenu: false,
        isOpen: false,
        icon: 'fas fa-home'
      },
      {
        label: 'Equidade em Saúde e MC',
        link: '/equidade-saude',
        hasSubmenu: false,
        isOpen: false,
        icon: 'fas fa-users'
      }
    ];
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  loadMenuData();
});

const toggleSubmenu = (clickedItem) => {
  if (clickedItem.hasSubmenu) {
    clickedItem.isOpen = !clickedItem.isOpen;
  }
};

const findParentCollection = (collection, item) => {
  for (const currentItem of collection) {
    if (currentItem === item) {
      return collection;
    }
    if (currentItem.hasSubmenu && currentItem.children) {
      const found = findParentCollection(currentItem.children, item);
      if (found) {
        return found;
      }
    }
  }
  return null;
};

const closeAllChildren = (item) => {
  if (item.hasSubmenu && item.children) {
    item.children.forEach(child => {
      child.isOpen = false;
      closeAllChildren(child);
    });
  }
};

onMounted(() => {
  // No initial setup needed for active state, as router-link handles it
});
</script>

<style scoped>
/* Sidebar specific styles here */
</style>
