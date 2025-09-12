<template>
  <div class="main-content">
    <div class="container-lg">
      <!-- Conteúdo do capítulo -->
      <div v-if="loading" class="text-center py-5">
        <div class="br-loading"></div>
        <p>Carregando capítulo...</p>
      </div>

      <div v-else-if="error" class="alert alert-danger">
        {{ error }}
      </div>

      <div v-else-if="!capitulo" class="alert alert-warning">
        Capítulo não encontrado.
      </div>

      <div v-else>
        <!-- Cabeçalho do capítulo -->
        <header class="mb-5">
          <div class="d-flex align-items-center mb-3">
            <i :class="[capitulo.icone, 'fa-2x', 'text-primary', 'me-3']"></i>
            <h1 class="h2 mb-0">{{ capitulo.titulo }}</h1>
          </div>
        </header>

        <!-- Conteúdo textual -->
        <section v-if="capitulo.texto && capitulo.texto.length > 0" class="mb-5">
          <div class="sus-card-info border-acessivel rounder-md p-4 mb-4">
            <div v-for="(paragrafo, index) in capitulo.texto" :key="index" class="card-info-text-block">
              <div v-html="paragrafo"></div>
            </div>
          </div>
        </section>

        <!-- Listas -->
        <section v-if="capitulo.listas && capitulo.listas.length > 0" class="mb-5">
          <div v-for="(lista, index) in capitulo.listas" :key="`lista-${index}`" class="sus-card-info border-acessivel rounder-md p-4 mb-4">
            <h4 class="h5 mb-3">{{ lista.titulo }}</h4>
            <ul class="mb-0">
              <li v-for="(item, itemIndex) in lista.itens" :key="itemIndex" class="mb-2">
                {{ item }}
              </li>
            </ul>
          </div>
        </section>

        <!-- Imagem (se houver) -->
        <section v-if="capitulo.imagem" class="mb-5">
          <div class="text-center">
            <img 
              :src="capitulo.imagem" 
              :alt="capitulo.descricaoImagem || 'Imagem ilustrativa'" 
              class="img-fluid rounded shadow"
              :aria-label="capitulo.descricaoImagem || 'Imagem ilustrativa'"
            />
            <p v-if="capitulo.descricaoImagem" class="text-muted mt-2 small">
              {{ capitulo.descricaoImagem }}
            </p>
          </div>
        </section>

        <!-- Cards de navegação para seções -->
        <section v-if="capitulo.secoes && capitulo.secoes.length > 0" class="mt-5">
          <h2 class="h4 mb-4">Seções</h2>
          <div class="row">
            <div 
              v-for="secao in capitulo.secoes" 
              :key="secao.id" 
              class="col-lg-4 col-md-6 mb-4"
            >
              <CardNavegacao 
                :card="{
                  id: secao.id,
                  titulo: secao.titulo,
                  descricao: secao.texto?.[0] || '',
                  icone: secao.icone,
                  link: `/capitulo/${capitulo.id}/${secao.id}`
                }" 
              />
            </div>
          </div>
        </section>

        <!-- Mensagem se não houver seções -->
        <div v-else class="alert alert-info">
          <i class="fas fa-info-circle me-2"></i>
          Este capítulo não possui seções.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import CardNavegacao from '../components/CardNavegacao.vue'
import { getCapituloById, generateBreadcrumbs, loadGuiaData } from '../services/dataService'

const route = useRoute()
const capitulo = ref(null)
const breadcrumbs = ref([])
const loading = ref(true)
const error = ref(null)

const loadCapituloData = async () => {
  try {
    loading.value = true
    error.value = null
    
    // Carregar dados do JSON
    await loadGuiaData()
    
    // Obter capítulo pelo ID da rota
    capitulo.value = getCapituloById(route.params.id)
    
    // Gerar breadcrumbs
    breadcrumbs.value = generateBreadcrumbs(route.params.id)
    
    if (!capitulo.value) {
      error.value = 'Capítulo não encontrado.'
    }
    
  } catch (err) {
    console.error('Erro ao carregar dados do capítulo:', err)
    error.value = 'Não foi possível carregar o conteúdo do capítulo.'
  } finally {
    loading.value = false
  }
}

// Watch para recarregar quando os parâmetros da rota mudarem
watch(() => route.params.id, loadCapituloData)

onMounted(() => {
  loadCapituloData()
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
  border-left: 4px solid #1351b4;
}

.sus-card-info h4 {
  color: #1351b4;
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
  color: #1351b4 !important;
}

.h2 {
  color: #1351b4;
  font-weight: 700;
}

.h4 {
  color: #1351b4;
  font-weight: 600;
  border-bottom: 2px solid #dee2e6;
  padding-bottom: 0.5rem;
}
</style>
