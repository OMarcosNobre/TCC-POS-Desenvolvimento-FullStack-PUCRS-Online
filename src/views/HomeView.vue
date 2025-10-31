<template>
  <div class="main-content">
    <!-- Indicador de carregamento principal para a view -->
    <div v-if="loading" class="text-center py-5"
      style="min-height: 300px; display: flex; flex-direction: column; justify-content: center; align-items: center;">
      <div class="br-loading"></div>
      <p class="mt-3">Carregando conteúdo...</p>
    </div>

    <!-- Indicador de erro -->
    <div v-else-if="error" class="alert alert-danger">
      Ocorreu um erro ao carregar o conteúdo. Por favor, tente novamente mais tarde.
    </div>

    <!-- Conteúdo principal quando carregado -->
    <div v-else>
      <!-- Conteúdo da capa -->
      <section id="conteudo-capa" v-if="capaData?.conteudo?.length > 0">
        <div class="sus-card-info border-acessivel rounder-md py-4 px-3 mb-4">
          <!-- 1. Imagens primeiro -->
          <div v-for="(item, index) in capaImages" :key="index" class="content-item image-content mb-0 text-center">
            <img :src="item.dados.src" :alt="Array.isArray(item.dados.alt) ? item.dados.alt.join(' ') : (item.dados.alt || '')" 
                 class="img-fluid rounded shadow">
          </div>

          <!-- 2. Título -->
          <h2 id="sus-titulo-home" class="py-0 m-0 align-content-center text-center">Seja bem-vindo(a) ao <strong>{{
              capaData.titulo }}</strong>!
          </h2>

          <!-- 3. Textos por último -->
          <div v-for="(item, index) in capaTexts" :key="index" class="content-item text-content sus-card-info my-1 meneleu">
            <div class="card-info-text-block mb-1">
              <p v-for="(paragrafo, pIndex) in item.dados" :key="pIndex" class="mx-0 my-0 px-0 py-0" v-html="paragrafo">
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Cards de Navegação para capítulos -->
      <section id="links-home" class="mt-0 px-0 py-0" v-if="capitulos.length > 0">
        <div class="cards-wrapper">
          <div v-for="capitulo in capitulos" :key="capitulo.id">
            <CardNavegacao :card="{
              id: capitulo.id,
              titulo: capitulo.titulo,
              descricao: '',
              icon: capitulo.icone,
              link: `/${capitulo.slug}`,
              hiperlink: capitulo.hiperlink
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
import ContentRenderer from '../components/ContentRenderer.vue'
import { getCapaData, getCapitulos, loading, error } from '../services/dataService'

// Os dados agora são reativos e obtidos diretamente do serviço.
// O carregamento é garantido pelo App.vue
const capaData = computed(() => getCapaData())
const capitulos = computed(() => getCapitulos())

// Filtra imagens da capa
const capaImages = computed(() => {
  return capaData.value?.conteudo?.filter(item => item.tipo === 'imagem') || []
})

// Filtra textos da capa
const capaTexts = computed(() => {
  return capaData.value?.conteudo?.filter(item => item.tipo === 'texto') || []
})

// A view usa os estados de loading e error diretamente do serviço global.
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

.images-banner-home img {
  height: 200px;
}

</style>
