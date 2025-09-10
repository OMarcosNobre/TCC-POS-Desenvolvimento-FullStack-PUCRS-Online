<template>
  <header class="br-header no-shadow no-shadow mb-0 pb-0" id="header" data-sticky="data-sticky">
    <div class="container-lg">
      <div class="header-top">
        <div class="header-logo">
          <router-link to="/" class="logo-link">
            <img src="/images/guia-mudanca-clima-logo.svg" alt="Logo Guia de Mudanças Climáticas" />
            <span class="br-divider vertical"
                  aria-label="Marca do Guia de Mudanças Climáticas"></span>
          </router-link>
          <div class="header-sign">Ministério da Saúde</div>
        </div>
        <div class="header-actions">
          <div class="header-links dropdown respo-hidder-a">
            <!-- <button class="br-button circle small" type="button" data-toggle="dropdown"
              aria-label="Abrir Acesso Rápido"><i class="fas fa-ellipsis-v" aria-hidden="true"></i>
            </button> -->
            <div class="br-list-a">
                <a class="br-item" href="javascript:void(0)">Ajuda</a><a class="br-item"
                href="javascript:void(0)">Dicionário de Termos</a><a class="br-item" href="javascript:void(0)">Regras de Uso</a>

            </div>
          </div>
          <span class="br-divider vertical mx-half mx-sm-1 respo-hidder-a"></span>
          <div class="header-search-trigger">
            <button class="br-button circle" type="button" aria-label="Abrir Busca" data-toggle="search"
              data-target=".header-search"><i class="fas fa-search" aria-hidden="true"></i>
            </button>
          </div>
          <div class="header-login">
            <div class="header-sign-in">
              <button class="br-sign-in small" type="button" data-trigger="login"><i class="fas fa-user"
                  aria-hidden="true"></i><span class="d-sm-inline">Entrar</span>
              </button>
            </div>
            <div class="header-avatar"></div>
          </div>
        </div>
      </div>
      <div class="header-bottom">
        <div class="header-menu">
          <div class="header-menu-trigger" id="header-navigation">
            <button class="br-button small circle" type="button" aria-label="Menu"
              id="navigation" @click="emit('toggle-sidebar')"><i class="fas fa-bars" aria-hidden="true"></i>
            </button>
          </div>
          <div class="header-info">
            <div class="header-title">Guia de Mudanças Climáticas</div>
            <!-- <div class="header-subtitle">Subtítulo do Header</div> -->
          </div>
        </div>
        <div class="header-search" id="main-searchbox">
          <div class="br-input has-icon">
            <label for="searchbox">Texto da pesquisa</label>
            <input id="searchbox" type="text" placeholder="O que você procura?" />
            <button class="br-button circle small laranja" type="button" aria-label="Pesquisar"><i
                class="fas fa-search" aria-hidden="true"></i>
            </button>
          </div>
          <button class="br-button circle search-close ml-1" type="button" aria-label="Fechar Busca"
            data-dismiss="search"><i class="fas fa-times" aria-hidden="true"></i>
          </button>
        </div>
      </div>
      <span class="header-line-separator"></span>
      <div class="bred-page d-flex pt-4">
        <div class="row">
          <div class="col">
            <div class="row">
              <div class="col-md-12">
                <nav class="br-breadcrumb">
                  <ol class="crumb-list pl-0 ml-0" role="list">
                    <li class="crumb home">
                      <router-link class="br-button circle" to="/">
                        <span class="sr-only">Página inicial</span>
                        <i class="fas fa-home"></i>
                      </router-link>
                    </li>
                    <li v-if="currentPage && currentPage !== 'Início'" class="crumb">
                      <i class="icon fas fa-chevron-right"></i>
                      <span tabindex="0" aria-current="page">{{ currentPage }}</span>
                    </li>
                    <li v-else class="crumb" data-active="active">
                      <i class="icon fas fa-chevron-right"></i>
                      <span tabindex="0" aria-current="page">Início</span>
                    </li>
                  </ol>
                </nav>
                <h1>{{ currentPage || 'Início' }}</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { dataService } from '../services/dataService';

const emit = defineEmits(['toggle-sidebar']);
const route = useRoute();
const currentPage = ref('Início');

const updatePageTitle = async () => {
  try {
    if (route.path === '/') {
      currentPage.value = 'Início';
      return;
    }

    const secaoSlug = route.params.secao;
    if (secaoSlug) {
      const secaoData = await dataService.getSection(secaoSlug);
      if (secaoData && secaoData.titulo) {
        currentPage.value = secaoData.titulo;
      } else {
        currentPage.value = secaoSlug.split('-').map(word => 
          word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
      }
    } else {
      currentPage.value = 'Início';
    }
  } catch (error) {
    console.error('Erro ao carregar título da página:', error);
    currentPage.value = 'Página';
  }
};

// Atualizar quando a rota mudar
watch(() => route.path, () => {
  updatePageTitle();
});

// Atualizar inicialmente
onMounted(() => {
  updatePageTitle();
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
</style>

<style scoped>
/* Header specific styles here */
</style>
