<template>
  <div class="busca-container">
    <div class="container-lg">
      <!-- Breadcrumb -->
      <div class="bred-page d-flex pt-4">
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
                <li class="crumb">
                  <i class="icon fas fa-chevron-right"></i>
                  <span tabindex="0" aria-current="page">Resultados da Busca</span>
                </li>
              </ol>
            </nav>
            <h1>Resultados da Busca</h1>
            
            <!-- Termo pesquisado -->
            <div v-if="searchQuery" class="search-term-info mb-4">
              <p class="mb-0">Resultados para: <strong>"{{ searchQuery }}"</strong></p>
              <small class="text-muted">{{ results.length }} resultado(s) encontrado(s)</small>
            </div>

            <!-- Loading -->
            <div v-if="loading" class="text-center py-5">
              <div class="br-loading" style="width: 3rem; height: 3rem;"></div>
              <p class="mt-3">Buscando conteúdo...</p>
            </div>

            <!-- Resultados -->
            <div v-else-if="results.length > 0" class="search-results">
              <div class="row">
                <div class="col-md-12">
                  <div class="results-grid">
                    <div v-for="(result, index) in results" :key="index" class="result-card sus-card mb-3">
                      <div class="card-body">
                        <div class="d-flex align-items-start mb-2">
                          <span class="badge me-2" :class="getBadgeClass(result.type)">
                            {{ getTypeLabel(result.type) }}
                          </span>
                          <h5 class="card-title mb-0 flex-grow-1">
                            <router-link :to="result.link" class="text-decoration-none">
                              {{ result.title }}
                            </router-link>
                          </h5>
                        </div>
                        <p class="card-text text-muted mb-2">{{ result.content }}</p>
                        <router-link :to="result.link" class="btn btn-sm btn-primary">
                          Ver conteúdo
                          <i class="fas fa-arrow-right ms-1"></i>
                        </router-link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Sem resultados -->
            <div v-else-if="!loading && searchQuery" class="no-results text-center py-5">
              <div class="br-icon fas fa-search" style="font-size: 3rem; color: var(--color-sus-medium);"></div>
              <h4 class="mt-3">Nenhum resultado encontrado</h4>
              <p class="text-muted">Tente usar palavras-chave diferentes ou termos mais gerais.</p>
              <router-link to="/" class="btn btn-primary">
                <i class="fas fa-home me-2"></i>
                Voltar para a página inicial
              </router-link>
            </div>

            <!-- Sem termo de busca -->
            <div v-else class="no-search-term text-center py-5">
              <div class="br-icon fas fa-search" style="font-size: 3rem; color: var(--color-sus-medium);"></div>
              <h4 class="mt-3">Digite um termo para buscar</h4>
              <p class="text-muted">Use o campo de busca no cabeçalho para pesquisar no conteúdo do guia.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { searchContent, loadGuiaData } from '../services/dataService'

const route = useRoute()
const searchQuery = ref('')
const results = ref([])
const loading = ref(false)

// Obter o termo de busca da query string
const getSearchQuery = () => {
  return route.query.q || ''
}

// Executar a busca
const performSearch = async () => {
  const query = getSearchQuery()
  searchQuery.value = query
  
  if (!query) {
    results.value = []
    return
  }

  loading.value = true
  try {
    // Garantir que os dados estão carregados
    await loadGuiaData()
    results.value = searchContent(query)
  } catch (error) {
    console.error('Erro na busca:', error)
    results.value = []
  } finally {
    loading.value = false
  }
}

// Helper para labels dos tipos
const getTypeLabel = (type) => {
  const labels = {
    capitulo: 'Capítulo',
    secao: 'Seção',
    ponto: 'Ponto'
  }
  return labels[type] || type
}

// Helper para classes dos badges
const getBadgeClass = (type) => {
  const classes = {
    capitulo: 'bg-primary',
    secao: 'bg-success',
    ponto: 'bg-info'
  }
  return classes[type] || 'bg-secondary'
}

// Watchers
watch(() => route.query.q, (newQuery) => {
  if (newQuery !== searchQuery.value) {
    performSearch()
  }
})

// Lifecycle
onMounted(() => {
  performSearch()
})
</script>

<style scoped>
.busca-container {
  min-height: 60vh;
  padding-bottom: 2rem;
}

.search-term-info {
  background-color: var(--color-sus-light);
  padding: 1rem;
  border-radius: 8px;
  border-left: 4px solid var(--color-sus-default);
}

.result-card {
  border: 1px solid var(--border-default);
  border-radius: 8px;
  transition: all 0.3s ease;
  background-color: var(--color-sus-bg);
}

.result-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-color: var(--color-sus-default);
}

.badge {
  font-size: 0.7rem;
  padding: 0.35rem 0.6rem;
}

.results-grid {
  display: grid;
  gap: 1rem;
}

.no-results,
.no-search-term {
  background-color: var(--color-sus-light);
  border-radius: 12px;
  padding: 3rem 2rem;
}

@media (max-width: 768px) {
  .results-grid {
    grid-template-columns: 1fr;
  }
  
  .search-term-info {
    padding: 0.75rem;
  }
}
</style>
