<template>
  <div class="main-content">
    <div>
      <!-- Banner com conteúdo da capa -->
      <section id="boas-vindas">
        <div class="sus-card-info border-acessivel text-center text-sm-left rounder-md py-4 px-3 mb-4" v-if="capaData && capaData.conteudo">
          <!-- Imagem da capa (primeira imagem encontrada no conteúdo) -->
          <div v-if="capaImagem" class="col-lg-12 d-flex align-items-center justify-content-center">
            <img :src="capaImagem.src" :alt="capaImagem.alt" class="img-fluid col-11 col-md-9 col-lg-7 col-xl-6 mb-3 mb-md-0 me-md-4"
              :aria-label="capaImagem.alt" />
          </div>
          
          <h2 id="sus-titulo-home" class="py-0 m-0 align-content-center text-center">Seja bem-vindo(a) ao <strong>{{
              capaData.titulo }}</strong>!
          </h2>
          
          <!-- Texto da capa (todos os textos encontrados no conteúdo) -->
          <p v-for="(texto, index) in capaTextos" :key="index" 
             id="sus-texto-home" 
             class="message-text py-0 pt-0 pb-0 m-0">{{ texto }}</p>
        </div>
        
        <div v-if="loading" class="text-center py-5" style="height: 260px; width: 100%; display: flex; justify-content: center; align-items: center; background-color: #f8f9fa;">
          <div class="br-loading"></div>
          <p>Carregando conteúdo...</p>
        </div>
      </section>

      <!-- Cards de Navegação para capítulos -->
      <section id="links-home" class="mt-0 px-0 py-0">
        <!-- <h2 class="h4 mb-4">Explore os capítulos</h2> -->
        <div v-if="loadingCapitulos" class="text-center py-3" style="height: 260px; width: 100%; display: flex; justify-content: center; align-items: center; background-color: #f8f9fa;">
          <div class="br-loading small"></div>
          <p>Carregando capítulos...</p>
        </div>

        <div v-else-if="error" class="alert alert-danger">
          {{ error }}
        </div>

        <div v-else class="cards-wrapper">
          <div v-for="capitulo in capitulos" :key="capitulo.id" >
            <CardNavegacao :card="{
              id: capitulo.id,
              titulo: capitulo.titulo,
              descricao: '',
              icone: capitulo.icone,
              link: `/${capitulo.slug}`
            }" />
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import CardNavegacao from '../components/CardNavegacao.vue'
import ContentRenderer from '../components/ContentRenderer.vue'
import { getCapaData, getCapitulos, loadGuiaData } from '../services/dataService'

const capaData = ref(null)
const capitulos = ref([])
const loading = ref(true)
const loadingCapitulos = ref(true)
const error = ref(null)

// Extrair imagem da capa do conteúdo sequencial
const capaImagem = computed(() => {
  if (!capaData.value?.conteudo) return null;
  return capaData.value.conteudo.find(item => item.tipo === 'imagem')?.dados || null;
})

// Extrair todos os textos da capa do conteúdo sequencial
const capaTextos = computed(() => {
  if (!capaData.value?.conteudo) return [];
  const textoItems = capaData.value.conteudo.filter(item => item.tipo === 'texto');
  return textoItems.flatMap(item => item.dados);
})

const loadHomeData = async () => {
  try {
    loading.value = true
    loadingCapitulos.value = true

    // Carregar dados do JSON
    await loadGuiaData()

    // Obter dados da capa
    capaData.value = getCapaData()

    // Obter capítulos para navegação
    capitulos.value = getCapitulos()

  } catch (err) {
    console.error('Erro ao carregar dados da home:', err)
    error.value = 'Não foi possível carregar o conteúdo da página inicial.'
  } finally {
    loading.value = false
    loadingCapitulos.value = false
  }
}

onMounted(() => {
  loadHomeData()
})
</script>

<style scoped>
.br-banner {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  padding: 3rem 0;
  margin-bottom: 2rem;
}

.title {
  color: #1351b4;
  font-weight: 700;
  margin-bottom: 1.5rem;
}

.description {
  font-size: 1.1rem;
  line-height: 1.6;
  color: #495057;
}

.description p {
  margin-bottom: 1rem;
}

.image-container {
  max-width: 400px;
}

.image-container img {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.image-container img:hover {
  transform: scale(1.02);
}

#links-home {
  background-color: #fff;
  padding: 2rem 0;
}

.h4 {
  color: #1351b4;
  font-weight: 600;
}
</style>
