<template>
  <section id="boas-vindas">
    <div v-if="loading" class="text-center py-5">
      <div class="br-loading"></div>
      <p>Carregando banner...</p>
    </div>
    
    <div v-else-if="error" class="alert alert-danger">
      {{ error }}
    </div>
    
    <div v-else class="sus-card-info d-flex border-acessivel text-center text-sm-left rounder-md py-4 px-2 mb-4">
      <div id="capa-home" class="bv-image d-flex justify-content-center align-items-center col-md-5">
        <img 
          :src="bannerData.image" 
          :alt="bannerData.altText"
          class="img-fluid w-100" 
          style="max-height: 400px; height: 100%; object-fit: contain;"
        >
      </div>
      <div class="bv-text d-flex col-md-8">
        <div class="content">
          <h1 id="sus-titulo-home" class="message-title py-1 m-0">
            Seja bem-vindo(a) ao <strong>{{ bannerData.titulo }}</strong>!
          </h1>
          <p id="sus-texto-home" class="message-text py-1 pt-4 m-0">
            {{ bannerData.texto }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getCapaData, loadGuiaData } from '../services/dataService';

const bannerData = ref({
  titulo: 'Guia de Mudanças Climáticas',
  texto: 'Carregando conteúdo...',
  image: '/images/guia-mudanca-clima-logo.svg',
  altText: 'Marca do Guia de Mudanças Climáticas'
});

const loading = ref(true);
const error = ref(null);

const loadBannerData = async () => {
  try {
    loading.value = true;
    // Carregar dados do JSON
    await loadGuiaData();
    
    // Obter dados da capa
    const capaData = getCapaData();
    
    if (capaData) {
      bannerData.value = {
        titulo: capaData.titulo || 'Guia de Mudanças Climáticas',
        texto: capaData.texto?.[0] || 'Carregando conteúdo...',
        image: capaData.imagem || '/images/guia-mudanca-clima-logo.svg',
        altText: capaData.descricaoImagem || 'Marca do Guia de Mudanças Climáticas'
      };
    }
  } catch (err) {
    console.error('Erro ao carregar banner:', err);
    error.value = 'Não foi possível carregar o conteúdo do banner.';
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  loadBannerData();
});
</script>

<style scoped>
/* Estilos específicos do banner */
.bv-image img {
  max-height: 400px;
  height: 100%;
  object-fit: contain;
}

.message-title {
  font-weight: var(--font-weight-medium);
}

@media (max-width: 768px) {
  .sus-card {
    flex-direction: column;
  }

  .bv-image,
  .bv-text {
    width: 100% !important;
    max-width: 100% !important;
    flex: 0 0 100% !important;
  }

  .bv-image {
    order: 1;
    margin-bottom: 1.5rem;
  }

  .bv-text {
    order: 2;
    padding: 0 1rem !important;
  }

  .message-title {
    font-size: 1.5rem;
    text-align: center;
  }

  .message-text {
    padding-top: 1rem !important;
    text-align: center;
  }
}
</style>
