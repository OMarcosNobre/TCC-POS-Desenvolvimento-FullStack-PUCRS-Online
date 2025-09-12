<template>
  <div class="main-content">
    <div>
      <!-- Banner com conteúdo da capa -->
      <section id="boas-vindas">
        <div class="sus-card d-flex border-acessivel text-center text-sm-left rounder-md py-4 px-2 mb-4" v-if="capaData">
          <div class="container-lg">
            <div class="info">
              <div class="row">
                <div class="col-lg-6">
                  <h1 class="title">{{ capaData.titulo }}</h1>
                  <div class="description">
                    <p v-for="(paragrafo, index) in capaData.texto" :key="index">{{ paragrafo }}</p>
                  </div>
                </div>
                <div class="col-lg-6 d-flex align-items-center justify-content-center">
                  <div class="image-container">
                    <img 
                      :src="capaData.imagem" 
                      :alt="capaData.descricaoImagem" 
                      class="img-fluid rounded"
                      :aria-label="capaData.descricaoImagem"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="row">
              <div class="col-md-12">
                <h1>{{ capaData.titulo }}</h1>
              </div>
            </div>
          </div>
        </div>
        
        <div v-if="loading" class="text-center py-5">
          <div class="br-loading"></div>
          <p>Carregando conteúdo...</p>
        </div>
      </section>
      
      <!-- Cards de Navegação para capítulos -->
      <section id="links-home" class="mt-5">
          <!-- <h2 class="h4 mb-4">Explore os capítulos</h2> -->
          <div v-if="loadingCapitulos" class="text-center py-3">
            <div class="br-loading small"></div>
            <p>Carregando capítulos...</p>
          </div>
          
          <div v-else-if="error" class="alert alert-danger">
            {{ error }}
          </div>
          
          <div v-else class="row">
            <div 
              v-for="capitulo in capitulos" 
              :key="capitulo.id" 
              class="col-lg-4 col-md-6 mb-4"
            >
              <CardNavegacao 
                :card="{
                  id: capitulo.id,
                  titulo: capitulo.titulo,
                  descricao: capitulo.texto?.[0] || '',
                  icone: capitulo.icone,
                  link: `/${capitulo.slug}`
                }" 
              />
            </div>
          </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import CardNavegacao from '../components/CardNavegacao.vue'
import { getCapaData, getCapitulos, loadGuiaData } from '../services/dataService'

const capaData = ref(null)
const capitulos = ref([])
const loading = ref(true)
const loadingCapitulos = ref(true)
const error = ref(null)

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
