<template>
  <div class="main-content">
    <div class="container-lg px-0 py-0">
      <!-- Conteúdo do ponto -->
      <div v-if="loading" class="text-center py-5">
        <div class="br-loading"></div>
        <p>Carregando conteúdo...</p>
      </div>

      <div v-else-if="error" class="alert alert-danger">
        {{ error }}
      </div>

      <div v-else-if="!ponto" class="alert alert-warning">
        Ponto não encontrado.
      </div>

      <div v-else>
        <!-- Cabeçalho do ponto -->
        <!-- <header class="mb-5">
          <div class="d-flex align-items-center mb-3">
            <i :class="[ponto.icone, 'fa-2x', 'text-primary', 'me-3']"></i>
            <h1 class="h2 mb-0">{{ ponto.titulo }}</h1>
          </div>
        </header> -->

        <!-- Conteúdo sequencial usando o ContentRenderer -->
        <ContentRenderer v-if="ponto.conteudo && ponto.conteudo.length > 0" :conteudo="ponto.conteudo" />

        <!-- Navegação para Detalhes -->
        <div v-if="ponto.detalhes && ponto.detalhes.length > 0" class="detalhes-section mt-5 pt-4 border-top">
          <h3 class="h3 mb-4">Detalhes</h3>
          <div class="detalhes-grid">
            <router-link
              v-for="detalhe in ponto.detalhes"
              :key="detalhe.slug"
              :to="`/${$route.params.capituloSlug}/${$route.params.secaoSlug}/${$route.params.pontoSlug}/${detalhe.slug}`"
              class="detalhe-card"
            >
              <div class="detalhe-card-content">
                <i class="fas fa-search detalhe-icon"></i>
                <h4 class="detalhe-title">{{ detalhe.titulo }}</h4>
                <p class="detalhe-description" v-if="detalhe.descricao">{{ detalhe.descricao }}</p>
              </div>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import ContentRenderer from '../components/ContentRenderer.vue'
import { getPontoBySlugs, loadGuiaData } from '../services/dataService'

const route = useRoute()
const ponto = ref(null)
const loading = ref(true)
const error = ref(null)

const loadPontoData = async () => {
  try {
    loading.value = true
    error.value = null
    
    await loadGuiaData()
    
    ponto.value = getPontoBySlugs(
      route.params.capituloSlug, 
      route.params.secaoSlug, 
      route.params.pontoSlug
    )
    
    if (!ponto.value) {
      error.value = 'Conteúdo não encontrado.'
    }
    
  } catch (err) {
    console.error('Erro ao carregar dados do ponto:', err)
    error.value = 'Não foi possível carregar o conteúdo.'
  } finally {
    loading.value = false
  }
}

watch(() => route.params.pontoSlug, loadPontoData, { immediate: true })

onMounted(() => {
  // Watcher handles initial load
});
</script>

<style scoped>
/* Styles are unchanged */
.breadcrumb {
  background-color: transparent;
  padding: 0;
  margin-bottom: 2rem;
}

.breadcrumb-item + .breadcrumb-item::before {
  content: "›";
}

.sus-card-info ul {
  padding-left: 1.5rem;
}

.sus-card-info li {
  line-height: 1.6;
  color: #495057;
}

.text-primary {
  color: #6f42c1 !important;
}

.h2 {
  color: #6f42c1;
  font-weight: 700;
}

.alert-success {
  background-color: #d4edda;
  border-color: #c3e6cb;
  color: #155724;
}

/* Estilos para Detalhes */
.detalhes-section {
  border-color: var(--border-separador) !important;
}

.detalhes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
}

.detalhe-card {
  display: block;
  text-decoration: none;
  color: inherit;
  border: 1px solid var(--border-default);
  border-radius: 8px;
  padding: 1.5rem;
  background-color: var(--color-sus-bg);
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.detalhe-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  border-color: var(--color-sus-default);
  text-decoration: none;
  color: inherit;
}

.detalhe-card-content {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.detalhe-icon {
  font-size: 1.5rem;
  color: var(--color-sus-default);
  margin-bottom: 1rem;
}

.detalhe-title {
  color: var(--color-sus-text);
  font-weight: 600;
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
}

.detalhe-description {
  color: var(--color-sus-text);
  opacity: 0.8;
  font-size: 0.9rem;
  line-height: 1.4;
  margin-bottom: 0;
}

/* Responsividade */
@media (max-width: 768px) {
  .detalhes-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .detalhe-card {
    padding: 1rem;
  }
}
</style>
