<template>
  <div class="main-content">
    <div class="container-lg">
      <!-- Conteúdo da seção -->
      <div v-if="loading" class="text-center py-5">
        <div class="br-loading"></div>
        <p>Carregando seção...</p>
      </div>

      <div v-else-if="error" class="alert alert-danger">
        {{ error }}
      </div>

      <div v-else-if="!secao" class="alert alert-warning">
        Seção não encontrada.
      </div>

      <div v-else>
        <!-- Cabeçalho da seção -->
        <header class="mb-5">
          <div class="d-flex align-items-center mb-3">
            <i :class="[secao.icone, 'fa-2x', 'text-primary', 'me-3']"></i>
            <h1 class="h2 mb-0">{{ secao.titulo }}</h1>
          </div>
        </header>

        <!-- Conteúdo textual -->
        <section v-if="secao.texto && secao.texto.length > 0" class="mb-5">
          <div class="sus-card-info border-acessivel rounder-md p-4 mb-4">
            <div v-for="(paragrafo, index) in secao.texto" :key="index" class="card-info-text-block">
              <div v-html="paragrafo"></div>
            </div>
          </div>
        </section>

        <!-- Listas -->
        <section v-if="secao.listas && secao.listas.length > 0" class="mb-5">
          <div v-for="(lista, index) in secao.listas" :key="`lista-${index}`" class="sus-card-info border-acessivel rounder-md p-4 mb-4">
            <h4 class="h5 mb-3">{{ lista.titulo }}</h4>
            <ul class="mb-0">
              <li v-for="(item, itemIndex) in lista.itens" :key="itemIndex" class="mb-2">
                {{ item }}
              </li>
            </ul>
          </div>
        </section>

        <!-- Imagem (se houver) -->
        <section v-if="secao.imagem" class="mb-5">
          <div class="text-center">
            <img 
              :src="secao.imagem" 
              :alt="secao.descricaoImagem || 'Imagem ilustrativa'" 
              class="img-fluid rounded shadow"
              :aria-label="secao.descricaoImagem || 'Imagem ilustrativa'"
            />
            <p v-if="secao.descricaoImagem" class="text-muted mt-2 small">
              {{ secao.descricaoImagem }}
            </p>
          </div>
        </section>

        <!-- Cards de navegação para pontos -->
        <section v-if="secao.pontos && secao.pontos.length > 0" class="mt-5">
          <h2 class="h4 mb-4">Pontos</h2>
          <div class="row">
            <div 
              v-for="ponto in secao.pontos" 
              :key="ponto.id" 
              class="col-lg-4 col-md-6 mb-4"
            >
              <CardNavegacao 
                :card="{
                  id: ponto.id,
                  titulo: ponto.titulo,
                  descricao: ponto.texto?.[0] || '',
                  icone: ponto.icone,
                  link: `/capitulo/${route.params.capituloId}/${route.params.secaoId}/${ponto.id}`
                }" 
              />
            </div>
          </div>
        </section>

        <!-- Mensagem se não houver pontos -->
        <div v-else class="alert alert-info">
          <i class="fas fa-info-circle me-2"></i>
          Esta seção não possui pontos.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import CardNavegacao from '../components/CardNavegacao.vue'
import { getSecaoByIds, generateBreadcrumbs, loadGuiaData } from '../services/dataService'

const route = useRoute()
const secao = ref(null)
const breadcrumbs = ref([])
const loading = ref(true)
const error = ref(null)

const loadSecaoData = async () => {
  try {
    loading.value = true
    error.value = null
    
    await loadGuiaData()
    
    secao.value = getSecaoByIds(route.params.capituloId, route.params.secaoId)
    
    breadcrumbs.value = generateBreadcrumbs(route.params.capituloId, route.params.secaoId)
    
    if (!secao.value) {
      error.value = 'Seção não encontrada.'
    }
    
  } catch (err) {
    console.error('Erro ao carregar dados da seção:', err)
    error.value = 'Não foi possível carregar o conteúdo da seção.'
  } finally {
    loading.value = false
  }
}

watch(() => [route.params.capituloId, route.params.secaoId], loadSecaoData)

onMounted(() => {
  loadSecaoData()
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
  border-left: 4px solid #28a745;
}

.sus-card-info h4 {
  color: #28a745;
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
  color: #28a745 !important;
}

.h2 {
  color: #28a745;
  font-weight: 700;
}

.h4 {
  color: #28a745;
  font-weight: 600;
  border-bottom: 2px solid #dee2e6;
  padding-bottom: 0.5rem;
}
</style>