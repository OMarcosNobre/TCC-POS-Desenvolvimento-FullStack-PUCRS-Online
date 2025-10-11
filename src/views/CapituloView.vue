<template>
  <div class="main-content">
    <div class="container-lg px-0 py-0">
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
        <!-- <header class="mb-5">
          <div class="d-flex align-items-center mb-3">
            <i :class="[capitulo.icone, 'fa-2x', 'text-primary', 'me-3']"></i>
            <h1 class="h2 mb-0">{{ capitulo.titulo }}</h1>
          </div>
        </header> -->

        <!-- Conteúdo sequencial usando o ContentRenderer -->
        <ContentRenderer v-if="capitulo.conteudo && capitulo.conteudo.length > 0" :conteudo="capitulo.conteudo" />

        <!-- Cards de navegação para seções -->
        <section v-if="capitulo.secoes && capitulo.secoes.length > 0" class="mt-0">
          <!-- <h2 class="h4 mb-4">Seções</h2> -->
          <div class="cards-wrapper">
            <div v-for="secao in capitulo.secoes" :key="secao.id">
              <CardNavegacao 
                :card="{
                  id: secao.id,
                  titulo: secao.titulo,
                  descricao: '',
                  icon: secao.icone,
                  link: `/${capitulo.slug}/${secao.slug}`
                }" 
              />
            </div>
          </div>
        </section>

        <!-- Mensagem se não houver seções -->
        <!-- <div v-else class="alert alert-info">
          <i class="fas fa-info-circle me-2"></i>
          Este capítulo não possui seções.
        </div> -->
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import CardNavegacao from '../components/CardNavegacao.vue'
import ContentRenderer from '../components/ContentRenderer.vue'
import { getCapituloBySlug, loadGuiaData } from '../services/dataService'

const route = useRoute()
const capitulo = ref(null)
const loading = ref(true)
const error = ref(null)

const loadCapituloData = async () => {
  try {
    loading.value = true
    error.value = null
    
    await loadGuiaData()
    
    // Fetch chapter by slug from the route
    capitulo.value = getCapituloBySlug(route.params.capituloSlug)
    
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

// Watch for changes in the slug parameter
watch(() => route.params.capituloSlug, loadCapituloData, { immediate: true })

onMounted(() => {
  // The watcher with immediate:true handles the initial load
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
  color: #1351b4 !important;
}

.h2 {
  color: #1351b4;
  font-weight: 700;
}

</style>
