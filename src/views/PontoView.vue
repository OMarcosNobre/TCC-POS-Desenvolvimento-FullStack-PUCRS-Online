<template>
  <div class="main-content">
    <div class="container-lg">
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
        <header class="mb-5">
          <div class="d-flex align-items-center mb-3">
            <i :class="[ponto.icone, 'fa-2x', 'text-primary', 'me-3']"></i>
            <h1 class="h2 mb-0">{{ ponto.titulo }}</h1>
          </div>
        </header>

        <!-- Conteúdo textual -->
        <section v-if="ponto.texto && ponto.texto.length > 0" class="mb-5">
          <div class="sus-card-info border-acessivel rounder-md p-4 mb-4">
            <div v-for="(paragrafo, index) in ponto.texto" :key="index" class="card-info-text-block">
              <div v-html="paragrafo"></div>
            </div>
          </div>
        </section>

        <!-- Listas -->
        <section v-if="ponto.listas && ponto.listas.length > 0" class="mb-5">
          <div v-for="(lista, index) in ponto.listas" :key="`lista-${index}`" class="sus-card-info border-acessivel rounder-md p-4 mb-4">
            <h4 class="h5 mb-3">{{ lista.titulo }}</h4>
            <ul class="mb-0">
              <li v-for="(item, itemIndex) in lista.itens" :key="itemIndex" class="mb-2">
                {{ item }}
              </li>
            </ul>
          </div>
        </section>

        <!-- Imagem (se houver) -->
        <section v-if="ponto.imagem" class="mb-5">
          <div class="text-center">
            <img 
              :src="ponto.imagem" 
              :alt="ponto.descricaoImagem || 'Imagem ilustrativa'" 
              class="img-fluid rounded shadow"
              :aria-label="ponto.descricaoImagem || 'Imagem ilustrativa'"
            />
            <p v-if="ponto.descricaoImagem" class="text-muted mt-2 small">
              {{ ponto.descricaoImagem }}
            </p>
          </div>
        </section>

        <!-- Mensagem de finalização -->
        <div class="alert alert-success mt-5">
          <i class="fas fa-check-circle me-2"></i>
          Você chegou ao final deste conteúdo. Use o menu lateral para navegar para outras seções.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { getPontoByIds, generateBreadcrumbs, loadGuiaData } from '../services/dataService'

const route = useRoute()
const ponto = ref(null)
const breadcrumbs = ref([])
const loading = ref(true)
const error = ref(null)

const loadPontoData = async () => {
  try {
    loading.value = true
    error.value = null
    
    await loadGuiaData()
    
    ponto.value = getPontoByIds(
      route.params.capituloId, 
      route.params.secaoId, 
      route.params.pontoId
    )
    
    breadcrumbs.value = generateBreadcrumbs(
      route.params.capituloId, 
      route.params.secaoId, 
      route.params.pontoId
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

watch(() => [
  route.params.capituloId, 
  route.params.secaoId, 
  route.params.pontoId
], loadPontoData)

onMounted(() => {
  loadPontoData()
})
</script>

<style scoped>
.breadcrumb {
  background-color: transparent;
  padding: 0;
  margin-bottom: 2rem;
}

.breadcrumb-item + .breadcrumb-item::before {
  content: "›";
}

.sus-card-info {
  background-color: #f8f9fa;
  border-left: 4px solid #6f42c1;
}

.sus-card-info h4 {
  color: #6f42c1;
  font-weight: 600;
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