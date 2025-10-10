<template>
  <div class="main-content">
    <!-- Indicador de carregamento principal para a view -->
    <div v-if="loading" class="text-center py-5" style="min-height: 300px; display: flex; flex-direction: column; justify-content: center; align-items: center;">
      <div class="br-loading"></div>
      <p class="mt-3">Carregando conteúdo...</p>
    </div>

    <!-- Indicador de erro -->
    <div v-else-if="error" class="alert alert-danger">
      Ocorreu um erro ao carregar o conteúdo. Por favor, tente novamente mais tarde.
    </div>

    <!-- Conteúdo principal quando carregado -->
    <div v-else>
      <!-- Banner com conteúdo da capa -->
      <section id="boas-vindas" v-if="capaData">
        <div class="sus-card-info border-acessivel text-center text-sm-left rounder-md py-4 px-3 mb-4">
          <div v-if="capaImagem" class="col-lg-12 d-flex align-items-center justify-content-center">
            <img :src="capaImagem.src" :alt="capaImagem.alt" class="img-fluid col-11 col-md-9 col-lg-7 col-xl-6 mb-3 mb-md-0 me-md-4"
              :aria-label="capaImagem.alt" />
          </div>
          
          <h2 id="sus-titulo-home" class="py-0 m-0 align-content-center text-center">Seja bem-vindo(a) ao <strong>{{
              capaData.titulo }}</strong>!
          </h2>
          
          <p v-for="(texto, index) in capaTextos" :key="index" 
             id="sus-texto-home" 
             class="message-text py-0 pt-0 pb-0 m-0">{{ texto }}</p>
        </div>
      </section>

      <!-- Cards de Navegação para capítulos -->
      <section id="links-home" class="mt-0 px-0 py-0" v-if="capitulos.length > 0">
        <div class="cards-wrapper">
          <div v-for="capitulo in capitulos" :key="capitulo.id" >
            <CardNavegacao :card="{
              id: capitulo.id,
              titulo: capitulo.titulo,
              descricao: '',
              icon: capitulo.icone,
              link: `/${capitulo.slug}`
            }" />
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import CardNavegacao from '../components/CardNavegacao.vue'
import { getCapaData, getCapitulos, loading, error } from '../services/dataService'

// Os dados agora são reativos e obtidos diretamente do serviço.
// O carregamento é garantido pelo App.vue
const capaData = computed(() => getCapaData())
const capitulos = computed(() => getCapitulos())

// A view usa os estados de loading e error diretamente do serviço global.

// Extrair imagem da capa do conteúdo sequencial
const capaImagem = computed(() => {
  if (!capaData.value?.conteudo) return null;
  const img = capaData.value.conteudo.find(item => item.tipo === 'imagem')?.dados;
  // Garante que o alt seja uma string
  if (img && Array.isArray(img.alt)) {
    return { ...img, alt: img.alt.join(' ') };
  }
  return img || null;
})

// Extrair todos os textos da capa do conteúdo sequencial
const capaTextos = computed(() => {
  if (!capaData.value?.conteudo) return [];
  const textoItems = capaData.value.conteudo.filter(item => item.tipo === 'texto');
  return textoItems.flatMap(item => item.dados);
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