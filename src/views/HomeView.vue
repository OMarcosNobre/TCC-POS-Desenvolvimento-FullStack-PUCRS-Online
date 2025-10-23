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
      <!-- BannerCapa - Banner principal -->
      <section id="banner-capa" v-if="capaData?.bannerCapa?.conteudo?.length > 0">
        <div class="sus-card-info border-acessivel text-center text-sm-left rounder-md py-4 px-3 mb-4">

          <!-- 1. Imagens primeiro -->
          <div v-for="(item, index) in bannerImages" :key="index" class="content-item image-content mb-4 text-center images-banner-home">
            <img :src="item.dados.src" :alt="item.dados.alt" class="img-fluid rounded shadow banner-image-responsive"
              :aria-label="item.dados.alt">
          </div>

          <!-- 2. Título fixo + título do banner -->
          <h2 id="sus-titulo-home" class="py-0 m-0 align-content-center text-center">Seja bem-vindo(a) ao <strong>{{
              capaData.bannerCapa.titulo || capaData.titulo }}</strong>!
          </h2>

          <!-- 3. Textos por último -->
          <div v-for="(item, index) in bannerTexts" :key="index" class="content-item text-content sus-card-info my-1">
            <div class="card-info-text-block mb-1">
              <p v-for="(paragrafo, pIndex) in item.dados" :key="pIndex" class="mx-0 my-0 px-0 py-0">
                {{ paragrafo }}
              </p>
            </div>
          </div>

        </div>
      </section>

      <!-- Box - Conteúdo adicional abaixo do banner -->
      <section id="box-capa" v-if="capaData?.box?.conteudo?.length > 0">
        <ContentRenderer :conteudo="capaData.box.conteudo" :is-nested="false" />
      </section>

      <!-- Conteúdo direto da capa (para compatibilidade) -->
      <section id="conteudo-capa" v-if="capaData?.conteudo?.length > 0">
        <div class="sus-card-info border-acessivel rounder-md py-4 px-3 mb-4">
          <ContentRenderer :conteudo="capaData.conteudo" :is-nested="false" />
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

// Filtra imagens do BannerCapa
const bannerImages = computed(() => {
  return capaData.value?.bannerCapa?.conteudo?.filter(item => item.tipo === 'imagem') || []
})

// Filtra textos do BannerCapa
const bannerTexts = computed(() => {
  return capaData.value?.bannerCapa?.conteudo?.filter(item => item.tipo === 'texto') || []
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
