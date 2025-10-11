<template>
  <div class="detalhe-view">
    <!-- Breadcrumb -->
    <div class="mb-4">
      <Breadcrumb :items="breadcrumbItems" />
    </div>

    <!-- Conteúdo do Detalhe -->
    <div v-if="detalhe" class="detalhe-content">
      <!-- Renderiza o conteúdo sequencial -->
      <ContentRenderer 
        :conteudo="detalhe.conteudo" 
        :title="detalhe.titulo"
        :icon="detalhe.icone"
      />
      
      <!-- Navegação entre Detalhes -->
      <div v-if="detalhesList.length > 1" class="detalhe-navigation mt-5 pt-4 border-top">
        <h4 class="h4 mb-3">Outros Detalhes</h4>
        <div class="detalhes-list">
          <router-link
            v-for="d in detalhesList"
            :key="d.slug"
            :to="`/${$route.params.capituloSlug}/${$route.params.secaoSlug}/${$route.params.pontoSlug}/${d.slug}`"
            class="br-item detalhe-link"
            :class="{ 'router-link-active': d.slug === $route.params.detalheSlug }"
          >
            <i class="fas fa-circle mr-2" style="font-size: 0.5rem;"></i>
            {{ d.titulo }}
          </router-link>
        </div>
      </div>
    </div>

    <!-- Loading -->
    <div v-else-if="loading" class="text-center py-5">
      <LoadingSpinner />
    </div>

    <!-- Erro -->
    <div v-else-if="error" class="alert alert-danger">
      <i class="fas fa-exclamation-triangle mr-2"></i>
      {{ error }}
    </div>

    <!-- Não encontrado -->
    <div v-else class="alert alert-warning">
      <i class="fas fa-search mr-2"></i>
      Detalhe não encontrado.
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { loadGuiaData, getPontoBySlugs } from '../services/dataService.js'
import Breadcrumb from '../components/Breadcrumb.vue'
import ContentRenderer from '../components/ContentRenderer.vue'
// import ContentHeader from '../components/ContentHeader.vue' // No longer needed here
import LoadingSpinner from '../components/LoadingSpinner.vue'

const route = useRoute()
const detalhe = ref(null)
const ponto = ref(null)
const loading = ref(false)
const error = ref(null)

// Computed properties
const breadcrumbItems = computed(() => {
  const items = [
    { title: 'Início', to: '/' }
  ]

  if (ponto.value) {
    // Capítulo
    items.push({
      title: ponto.value.capituloTitulo,
      to: `/${route.params.capituloSlug}`
    })

    // Seção
    items.push({
      title: ponto.value.secaoTitulo,
      to: `/${route.params.capituloSlug}/${route.params.secaoSlug}`
    })

    // Ponto
    items.push({
      title: ponto.value.titulo,
      to: `/${route.params.capituloSlug}/${route.params.secaoSlug}/${route.params.pontoSlug}`
    })

    // Detalhe atual
    if (detalhe.value) {
      items.push({
        title: detalhe.value.titulo,
        to: null // Current page
      })
    }
  }

  return items
})

const detalhesList = computed(() => {
  return ponto.value?.detalhes || []
})

// Carregar dados
const loadData = async () => {
  loading.value = true
  error.value = null

  try {
    await loadGuiaData()
    
    // Buscar ponto pai
    ponto.value = getPontoBySlugs(
      route.params.capituloSlug,
      route.params.secaoSlug,
      route.params.pontoSlug
    )

    if (ponto.value && ponto.value.detalhes) {
      // Buscar detalhe específico
      detalhe.value = ponto.value.detalhes.find(
        d => d.slug === route.params.detalheSlug
      )
      
      if (!detalhe.value) {
        error.value = 'Detalhe não encontrado'
      }
    } else {
      error.value = 'Ponto não encontrado ou sem detalhes'
    }
  } catch (err) {
    error.value = err.message || 'Erro ao carregar detalhe'
    console.error('Erro ao carregar detalhe:', err)
  } finally {
    loading.value = false
  }
}

// Watchers para mudanças de rota
watch(
  () => route.params,
  () => {
    loadData()
  },
  { immediate: true }
)

// Carregar dados inicial
onMounted(() => {
  loadData()
})
</script>

<style scoped>
.detalhe-view {
  max-width: 100%;
}

.detalhe-content {
  background: var(--color-sus-bg);
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.detalhe-navigation {
  border-color: var(--border-separador) !important;
}

.detalhes-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.detalhe-link {
  padding: 0.75rem 1rem;
  border-radius: 4px;
  text-decoration: none;
  color: var(--color-sus-text);
  border: 1px solid var(--border-default);
  transition: all 0.3s ease;
}

.detalhe-link:hover {
  background-color: var(--color-sus-light);
  border-color: var(--color-sus-default);
}

.detalhe-link.router-link-active {
  background-color: var(--color-sus-default);
  color: white;
  border-color: var(--color-sus-default);
}

/* Responsividade */
@media (max-width: 768px) {
  .detalhe-content {
    padding: 1rem;
  }
  
  .detalhe-navigation {
    margin-top: 2rem;
    padding-top: 1rem;
  }
}
</style>
