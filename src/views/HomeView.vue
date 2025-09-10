<template>
  <br-content>
    <div class="main-content">
      <div>
        <!-- Banner Dinâmico -->
        <BannerDinamico />
        
        <!-- Cards de Navegação -->
        <section id="links-home">
          <div v-if="loading" class="text-center py-5">
            <div class="br-loading"></div>
            <p>Carregando cards...</p>
          </div>
          
          <div v-else-if="error" class="alert alert-danger">
            {{ error }}
          </div>
          
          <div v-else class="cards-wrapper mx-0 px-0 mb-4">
            <CardNavegacao 
              v-for="card in cards" 
              :key="card.id" 
              :card="card" 
            />
          </div>
        </section>
        
        <!-- Conteúdo Informativo (será movido para views específicas) -->
        <section id="informações" v-if="false">
          <div class="sus-card-info d-flex flex-md-column border-acessivel text-center text-sm-left rounder-md py-4 px-3 mb-4">
            <div class="card-info-text-block d-flex flex-md-column col-md-12">
              <p class="py-0 m-0"><strong>Equidade em Saúde e Mudanças Climáticas</strong></p>
              <p class="py-0 m-0">
                Este conteúdo foi movido para a seção específica de "Equidade em Saúde".
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  </br-content>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import BannerDinamico from '../components/BannerDinamico.vue';
import CardNavegacao from '../components/CardNavegacao.vue';
import { dataService } from '../services/dataService';

const cards = ref([]);
const loading = ref(true);
const error = ref(null);

const loadCardsData = async () => {
  try {
    loading.value = true;
    const homeData = await dataService.getHomeData();
    
    if (homeData && homeData.cardsNavegacao) {
      cards.value = homeData.cardsNavegacao;
    }
  } catch (err) {
    console.error('Erro ao carregar cards:', err);
    error.value = 'Não foi possível carregar os cards de navegação.';
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  loadCardsData();
});
</script>

<style scoped>
/* HomeView specific styles here */
</style>
