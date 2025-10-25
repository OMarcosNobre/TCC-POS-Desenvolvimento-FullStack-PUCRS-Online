<template>
  <header>
    <div class="br-header no-shadow mb-0 pb-0" id="header">
      <div class="container-lg">
        <div class="header-top">
            <div class="header-logo">
            <router-link to="/" class="logo-link">
              <img :src="getCurrentLogo()" :alt="`Logo ${site.Nome}`" />
              <span class="br-divider vertical" :aria-label="`Marca do ${site.Nome}`"></span>
            </router-link>
            <div class="header-sign">Ministério da Saúde</div>
          </div>
          <div class="header-actions noview-max-768">
            <!-- <div class="header-links dropdown respo-hidder-a">
            <div class="br-list-a">
                <a class="br-item" href="javascript:void(0)">Ajuda</a><a class="br-item"
                href="javascript:void(0)">Dicionário de Termos</a><a class="br-item" href="javascript:void(0)">Regras de Uso</a>
            </div>
          </div>
          <span class="br-divider vertical mx-half mx-sm-1 respo-hidder-a"></span> -->
            <!-- Elementos desktop - visíveis em qualquer tela maior que 768px -->
            <a class="link-contraste rounded-full" id="setConstrast" @click="toggleHighContrast">
              <span class="fas fa-adjust" aria-hidden="true"></span>
              <span class="sr-only">Mudar para o modo de alto contraste</span>
            </a>

            <!-- lupa de busca e x fechar -->
            <!-- <div class="header-search-trigger d-none d-md-flex" :class="{ 'd-none': !isMobile }">
            <button class="br-button circle" type="button" aria-label="Abrir Busca" @click="toggleSearch">
              <i :class="isSearchVisible ? 'fas fa-times' : 'fas fa-search'" aria-hidden="true"></i>
            </button>
          </div> -->

            <!-- <div class="header-login">
            <div class="header-sign-in">
              <button class="br-sign-in small" type="button" data-trigger="login"><i class="fas fa-user"
                  aria-hidden="true"></i><span class="d-sm-inline">Entrar</span>
              </button>
            </div>
            <div class="header-avatar"></div>
          </div> -->
          </div>
        </div>
        <div class="header-bottom-container" :class="{ 'sticky-active': isSticky }">

          <div class="header-bottom py-3" :class="{ 'container-lg': isSticky }">
            <!-- Container flex para menu e actions mobile -->
            <div class="header-top-row d-flex justify-content-between align-items-center w-100">
              <!-- Header menu - sempre visível -->
              <div class="header-menu" :class="{ 'd-none': isMobile && isSearchVisible }">
                <div class="header-menu-trigger" id="header-navigation">
                  <button class="br-button small circle" type="button" 
                    aria-label="Abrir menu de navegação" 
                    aria-expanded="false"
                    aria-controls="sidebar-menu"
                    id="navigation"
                    @click="emit('toggle-sidebar')">
                    <i class="fas fa-bars" aria-hidden="true"></i>
                  </button>
                </div>

                <div class="header-info mx-0 my-0 py-0 px-2">
                  <h1 class="header-title my-0 py-2" id="main-title">{{ capaTitle }}</h1>
                </div>
              </div>

              <div class="header-search" id="main-searchbox" :class="{ 'd-none': isMobile && !isSearchVisible }">
                <div class="br-input has-icon">
                  <label for="searchbox">Texto da pesquisa</label>
                  <button v-if="searchTerm" class="br-button circle small search-clear" type="button"
                    aria-label="Limpar busca" @click="clearSearch">
                    <i class="fas fa-times" aria-hidden="true"></i>
                  </button>
                  <input id="searchbox" class="sus-input-field" type="text" placeholder="O que você procura?"
                    v-model="searchTerm" @keypress="handleKeyPress" />
                  <button class="br-button circle small laranja" type="button" aria-label="Pesquisar"
                    @click="handleSearchClick" :disabled="isSearching">
                    <i v-if="!isSearching" class="fas fa-search" aria-hidden="true"></i>
                    <div v-else class="search-spinner"></div>
                  </button>
                </div>
                <button v-if="isMobile" class="br-button circle search-close ml-1" type="button"
                  aria-label="Fechar Busca" @click="toggleSearch"><i class="fas fa-times" aria-hidden="true"></i>
                </button>
                <button v-else class="br-button circle search-close ml-1" type="button" aria-label="Fechar Busca"
                  data-dismiss="search"><i class="fas fa-times" aria-hidden="true"></i>
                </button>
              </div>
              <div class="mx-2 noview-min-768" :class="{ 'd-none': isMobile && !isSearchVisible }"></div>

              <!-- Elementos mobile - visíveis apenas quando a busca NÃO está aberta -->
              <div class="header-actions-mobile d-flex noview-min-768 align-items-center"
                :class="{ 'd-none': isMobile && isSearchVisible }">
                <a class="link-contraste rounded-full mr-2" id="setConstrastMobile" @click="toggleHighContrast"
                  :class="{ 'd-none': isMobile && isSearchVisible }">
                  <span class="fas fa-adjust" aria-hidden="true"></span>
                  <span class="sr-only">Mudar para o modo de alto contraste</span>
                </a>
                <div class="header-search-trigger">
                  <button class="br-button circle" type="button" aria-label="Abrir Busca" @click="toggleSearch">
                    <i :class="isSearchVisible ? 'fas fa-times' : 'fas fa-search'" aria-hidden="true"></i>
                  </button>
                </div>
              </div>
            </div>

          </div>
          <span class="header-line-separator"></span>
          <div class="bred-page d-flex pt-3" :class="{ 'container-lg': isSticky }">
            <div class="row">
              <div class="col">
                <div class="row">
                  <div class="col-md-12">
                    <nav class="br-breadcrumb">
                      <ol class="crumb-list pl-0 ml-0" role="list">
                        <li class="crumb home p-1">
                          <router-link class="br-button circle" to="/">
                            <span class="sr-only">Página inicial</span>
                            <i class="fas fa-home"></i>
                          </router-link>
                        </li>
                        <li v-for="(breadcrumb, index) in breadcrumbs" :key="index" class="crumb">
                          <i class="icon fas fa-chevron-right"></i>
                          <router-link v-if="index < breadcrumbs.length - 1" :to="breadcrumb.to"
                            class="text-decoration-none">
                            {{ breadcrumb.title }}
                          </router-link>
                          <span v-else tabindex="0" aria-current="page">{{ breadcrumb.title }}</span>
                        </li>
                      </ol>
                    </nav>
                    <h1 class="title-breadcrumb">{{ currentPage || 'Início' }}</h1>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
        <!-- Placeholder para quando o header-bottom-container estiver fixo -->
        <div class="header-bottom-container-placeholder"></div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, watch, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { loadGuiaData, generateBreadcrumbs, getCapaData } from '../services/dataService';
import { getBrandingConfig, getSiteConfig } from '../services/configService';

const emit = defineEmits(['toggle-sidebar']);
const route = useRoute();
const router = useRouter();
const currentPage = ref('Início');
const breadcrumbs = ref([]);
const capaTitle = ref('Guia de Mudanças Climáticas');
const isHighContrast = ref(false);
const searchTerm = ref('');
const isSearchVisible = ref(false);
const isMobile = ref(window.innerWidth < 768);
const isSticky = ref(false);
const isSearching = ref(false);

// Configurações do site agora são reativas
const site = computed(() => getSiteConfig());
const branding = computed(() => getBrandingConfig());

// Função para alternar o tema de alto contraste
const toggleHighContrast = () => {
  isHighContrast.value = !isHighContrast.value;
  
  if (isHighContrast.value) {
    document.documentElement.setAttribute('data-theme', 'high-contrast');
    localStorage.setItem('theme', 'high-contrast');
  } else {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('theme', 'normal');
  }
};

// Verificar tema salvo no carregamento
const checkSavedTheme = () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'high-contrast') {
    isHighContrast.value = true;
    document.documentElement.setAttribute('data-theme', 'high-contrast');
  }
};

const updatePageData = async () => {
  try {
    await loadGuiaData();
    
    const { capituloSlug, secaoSlug, pontoSlug } = route.params;

    if (route.path === '/') {
      // Usar o título da capa quando estiver na página inicial
      const capaData = getCapaData();
      capaTitle.value = capaData?.bannerCapa?.titulo || 'Guia de Mudanças Climáticas';
      currentPage.value = 'Início';
      breadcrumbs.value = [{ title: 'Início', to: '/' }];
    } else if (route.path === '/busca') {
      capaTitle.value = 'Guia de Mudanças Climáticas';
      currentPage.value = 'Resultados da Busca';
      breadcrumbs.value = [
        { title: 'Início', to: '/' },
        { title: 'Busca', to: '/busca' }
      ];
    } else {
      capaTitle.value = 'Guia de Mudanças Climáticas';
      breadcrumbs.value = generateBreadcrumbs(capituloSlug, secaoSlug, pontoSlug);
      if (breadcrumbs.value.length > 0) {
        currentPage.value = breadcrumbs.value[breadcrumbs.value.length - 1].title;
      } else {
        currentPage.value = 'Conteúdo'; // Fallback
      }
    }
    
  } catch (error) {
    console.error('Erro ao carregar dados da página:', error);
    capaTitle.value = 'Guia de Mudanças Climáticas';
    currentPage.value = 'Página';
    breadcrumbs.value = [];
  }
};

watch(() => route.path, updatePageData, { immediate: true });

// Função para executar a busca
const performSearch = async () => {
  const term = searchTerm.value.trim();
  if (!term) return;

  isSearching.value = true;
  
  try {
    // Simular um pequeno delay para mostrar o loading
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Navegar para a página de resultados
    router.push({
      path: '/busca',
      query: { q: term }
    });
  } finally {
    isSearching.value = false;
    // Limpar o campo de busca após a pesquisa
    searchTerm.value = '';
  }
};

// Handler para tecla Enter no input
const handleKeyPress = (event) => {
  if (event.key === 'Enter') {
    performSearch();
    
    // Em mobile, após buscar com Enter, esconder o campo de busca e mostrar o menu
    if (isMobile.value) {
      isSearchVisible.value = false;
    }
  }
};

// Handler para clique no botão de pesquisa
const handleSearchClick = () => {
  performSearch();
  
  // Em mobile, após buscar, esconder o campo de busca e mostrar o menu
  if (isMobile.value) {
    isSearchVisible.value = false;
  }
};

// Função para limpar o campo de busca
const clearSearch = () => {
  searchTerm.value = '';
};

// Função para alternar a visibilidade da busca
const toggleSearch = () => {
  isSearchVisible.value = !isSearchVisible.value;
};

// Função para verificar se está em mobile
const checkMobile = () => {
  isMobile.value = window.innerWidth < 768;
  // Se não for mobile, garantir que a busca esteja visível
  if (!isMobile.value) {
    isSearchVisible.value = true;
  } else {
    // Se for mobile, garantir que a busca esteja escondida por padrão
    // e o menu esteja visível por padrão
    isSearchVisible.value = false;
  }
};

// Função de throttling para otimizar performance
const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
};

// Função para calcular e atualizar a altura do header dinamicamente
const updateHeaderHeight = () => {
  const headerTop = document.querySelector('.header-top');
  const headerBottomContainer = document.querySelector('.header-bottom-container');
  
  if (headerTop && headerBottomContainer) {
    const headerTopRect = headerTop.getBoundingClientRect();
    const headerBottomRect = headerBottomContainer.getBoundingClientRect();
    
    // Se o header-top estiver visível (acima ou na tela), usar altura total
    // Se o header-top estiver fora da tela (sticky ativo), usar apenas header-bottom-container
    let totalHeaderHeight;
    
    if (headerTopRect.top >= 0) {
      // Header-top ainda está visível - usar altura total
      const headerTopHeight = headerTopRect.height;
      const headerBottomHeight = headerBottomRect.height;
      totalHeaderHeight = headerTopHeight + headerBottomHeight;
      console.log('Header-top visível - usando altura total:', totalHeaderHeight);
    } else {
      // Header-top está fora da tela (sticky ativo) - usar apenas header-bottom-container
      totalHeaderHeight = headerBottomRect.height;
      console.log('Header-top fora da tela - usando apenas header-bottom:', totalHeaderHeight);
    }
    
    document.documentElement.style.setProperty('--header-height', `${totalHeaderHeight}px`);
    console.log('--header-height atualizado para:', totalHeaderHeight, 'px');
  } else {
    console.log('Elementos não encontrados:', { headerTop: !!headerTop, headerBottomContainer: !!headerBottomContainer });
  }
};

// Função para detectar scroll e ativar/desativar sticky baseado no header-top
const handleScroll = () => {
  const headerTop = document.querySelector('.header-top');
  const headerBottomContainer = document.querySelector('.header-bottom-container');
  const placeholder = document.querySelector('.header-bottom-container-placeholder');
  
  if (headerTop && headerBottomContainer && placeholder) {
    const headerTopRect = headerTop.getBoundingClientRect();
    
    // Ativar sticky quando header-top saiu completamente da tela
    // Usando uma margem de 1px para evitar flickering
    if (headerTopRect.bottom <= 0) {
      isSticky.value = true;
      // Calcular altura dinâmica do placeholder
      const containerHeight = headerBottomContainer.getBoundingClientRect().height;
      placeholder.style.height = `${containerHeight}px`;
    } 
    // Desativar sticky quando header-top voltou a ser visível
    else if (headerTopRect.top >= 0) {
      isSticky.value = false;
      placeholder.style.height = '0';
    }
  }
};

// Função para obter a logo atual baseada no tema
const getCurrentLogo = () => {
  // Se estiver em alto contraste, usar a logo de contraste se disponível
  if (isHighContrast.value) {
    return branding.value.LogoContraste || branding.value.Logo;
  }
  // Caso contrário, usar a logo padrão
  return branding.value.Logo;
};

// Versão throttled do handleScroll
const throttledHandleScroll = throttle(handleScroll, 16); // ~60fps

onMounted(() => {
  updatePageData();
  checkSavedTheme();
  checkMobile();
  
  // Atualizar altura do header inicialmente
  updateHeaderHeight();
  
  // Adicionar listener para redimensionamento
  window.addEventListener('resize', () => {
    checkMobile();
    updateHeaderHeight(); // Recalcular altura quando a janela for redimensionada
  });
  
  // Adicionar listener para scroll com throttling
  window.addEventListener('scroll', throttledHandleScroll);
});
</script>

<style scoped>
.logo-link {
  display: flex;
  align-items: center;
  text-decoration: none;
  color: inherit;
}

.logo-link:hover {
  opacity: 0.8;
}

/* Estilos para o botão de limpar busca */
.br-input.has-icon {
  position: relative;
}

.search-clear {
  position: absolute;
  left: 8px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
}

.br-input.has-icon input {
  padding-left: 40px !important;
}

.br-input.has-icon .br-button.circle.small.laranja {
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
}

.br-header .header-bottom {
  justify-content: space-between;
  margin-top: 0px;
}

/* Estilos para os elementos mobile no header-bottom */
.header-actions-mobile {
  margin-left: auto;
  gap: 0.5rem;
}

.header-actions-mobile .link-contraste {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  background-color: transparent;
  border-radius: 30px;
  /* border: 1px solid #1351b4; */
  color: #1351b4;
  text-decoration: none;
  transition: all 0.2s ease;
}

.header-actions-mobile .link-contraste:hover {
  background-color: #1351b4;
  color: white;
}

/* Ajustes para o layout responsivo do header-menu */
.header-menu {
  display: flex;
  align-items: center;
  width: 100%;
}

.header-menu-trigger {
  margin-right: 0rem;
}

.header-info {
  flex: 1;
  min-width: 0;
}

/* Garantir que o título não quebre o layout */
.header-title {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

/* Estilos para o novo container flex */
.header-top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.header-fided {
  position: fixed;
  z-index: 1030;
  width: 100%;
  top: -16px;
}

/* Ajustes para mobile - garantir que o header-menu ocupe espaço adequado */
@media (max-width: 768px) {
  .header-menu {
    flex: 1;
    min-width: 0;
  }
  
  .header-actions-mobile {
    flex-shrink: 0;
  }

  .noview-max-768 {
    display: none !important;
  }

}

/* Estilos para o header-bottom-container quando fixo */
.header-bottom-container.sticky-active {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background-color: var(--color-sus-bg);
  /* box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15); */
}

/* Espaço reservado para quando o header-bottom-container estiver fixo */
.header-bottom-container-placeholder {
  height: 0;
}

/* Spinner para busca */
.search-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Ajustes para desktop - garantir que o elemento apareça em telas */
@media (min-width: 767.98px) {
  .noview-min-768 {
    display: none !important;
  }

  .br-header .header-search {
    margin-top: 0px;
    width: auto;
  }
}

</style>
