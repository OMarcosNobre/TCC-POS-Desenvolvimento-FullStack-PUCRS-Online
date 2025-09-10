<template>
  <br-content>
    <div class="main-content">
      <div v-if="loading" class="text-center py-5">
        <div class="br-loading"></div>
        <p>Carregando conteúdo...</p>
      </div>

      <div v-else-if="error" class="alert alert-danger">
        {{ error }}
      </div>

      <div v-else-if="secaoData">
        <!-- Cabeçalho da Seção -->
        <!-- <section class="mb-5">
          <div class="d-flex align-items-center mb-4">
            <span class="sus-avatar mr-3">
              <span class="sus-icone">
                <i :class="secaoData.icon" aria-hidden="true"></i>
              </span>
            </span>
            <h1 class="m-0">{{ secaoData.titulo }}</h1>
          </div>
        </section> -->

        <!-- Conteúdo da Seção -->
        <section v-for="item in secaoData.conteudo" :key="item.id" class="mb-4">
          <div class="sus-card-info d-flex flex-md-column border-acessivel rounder-md py-4 px-3 mb-4">
            <div class="card-info-text-block d-flex flex-md-column col-md-12">
              <h2 class="h4 mb-3">{{ item.titulo }}</h2>
              <div v-if="item.tipo === 'texto'" class="conteudo-texto">
                <p v-for="(paragraph, index) in formatText(item.texto)" :key="index" class="mb-3">
                  {{ paragraph }}
                </p>
              </div>
              <div v-else-if="item.tipo === 'lista'" class="conteudo-lista">
                <div v-html="formatList(item.texto)"></div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div v-else class="text-center py-5">
        <h2>Seção não encontrada</h2>
        <p>A seção que você está procurando não existe.</p>
        <router-link to="/" class="br-button">Voltar para o início</router-link>
      </div>
    </div>
  </br-content>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { dataService } from '../services/dataService';

const route = useRoute();
const secaoData = ref(null);
const loading = ref(true);
const error = ref(null);

const formatText = (text) => {
  return text.split('\n\n').filter(paragraph => paragraph.trim());
};

const formatList = (text) => {
  return text
    .split('\n')
    .map(line => {
      if (line.trim().startsWith('•')) {
        return `<li>${line.replace('•', '').trim()}</li>`;
      }
      if (line.trim().startsWith('Vulneráveis:') || line.trim().startsWith('Vulnerabilizados:')) {
        return `<h4 class="mt-3 mb-2">${line.trim()}</h4>`;
      }
      return line;
    })
    .join('')
    .replace(/<li>/g, '<ul class="mb-3"><li>')
    .replace(/<\/li>(?!.*<li>)/g, '</li></ul>')
    .replace(/<\/li><ul/g, '</li></ul><ul');
};

const loadSecaoData = async (secaoSlug) => {
  try {
    loading.value = true;
    error.value = null;
    
    const data = await dataService.getSection(secaoSlug);
    
    if (data) {
      secaoData.value = data;
    } else {
      error.value = 'Seção não encontrada';
    }
  } catch (err) {
    console.error('Erro ao carregar seção:', err);
    error.value = 'Não foi possível carregar o conteúdo da seção.';
  } finally {
    loading.value = false;
  }
};

// Carregar dados quando a rota mudar
watch(() => route.params.secao, (newSecao) => {
  if (newSecao) {
    loadSecaoData(newSecao);
  }
}, { immediate: true });

// Carregar dados inicial
onMounted(() => {
  if (route.params.secao) {
    loadSecaoData(route.params.secao);
  }
});
</script>

<style scoped>
.conteudo-texto {
  line-height: 1.6;
}

.conteudo-texto p:last-child {
  margin-bottom: 0;
}

.conteudo-lista {
  line-height: 1.6;
}

.conteudo-lista ul {
  padding-left: 1.5rem;
  margin-bottom: 1rem;
}

.conteudo-lista li {
  margin-bottom: 0.5rem;
}

.sus-icone {
  background-color: var(--color-sus-default);
  border-radius: 8px;
  color: #ffffff;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.sus-card-info {
  background-color: var(--bg-pure-white);
}

@media (max-width: 768px) {
  .sus-icone {
    width: 50px;
    height: 50px;
    font-size: 1.2rem;
  }
  
  h1 {
    font-size: 1.8rem;
  }
}
</style>
