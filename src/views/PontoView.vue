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
</style>
