<template>
  <div class="content-renderer">
    <div v-for="(item, index) in conteudo" :key="index" class="content-item mb-4">
      
      <!-- Texto -->
      <div v-if="item.tipo === 'texto'" class="text-content">
        <div class="sus-card-info border-acessivel rounder-md p-4">
          <div v-for="(paragrafo, pIndex) in item.dados" :key="pIndex" class="card-info-text-block">
            <p class="mx-0 my-0 px-0 py-0" v-html="paragrafo"></p>
          </div>
        </div>
      </div>
      
      <!-- Imagem -->
      <div v-else-if="item.tipo === 'imagem'" class="image-content">
        <div class="sus-card-info border-acessivel rounder-md p-4 text-center">
          <img 
            :src="item.dados.src" 
            :alt="item.dados.alt || 'Imagem ilustrativa'" 
            class="img-fluid rounded shadow"
            :aria-label="item.dados.alt || 'Imagem ilustrativa'"
          />
          <p v-if="item.dados.alt" class="text-muted mt-2 small">
            {{ item.dados.alt }}
          </p>
        </div>
      </div>
      
      <!-- Lista -->
      <div v-else-if="item.tipo === 'lista'" class="list-content">
        <div class="sus-card-info border-acessivel rounder-md p-4">
          <h4 v-if="item.dados.titulo" class="mb-3">{{ item.dados.titulo }}</h4>
          <ul class="mb-0">
            <li v-for="(listItem, itemIndex) in item.dados.itens" :key="itemIndex" class="mb-2">
              <p class="mb-0" v-html="listItem"></p>
            </li>
          </ul>
        </div>
      </div>
      
      <!-- Link -->
      <div v-else-if="item.tipo === 'link'" class="link-content">
        <div class="sus-card-info border-acessivel rounder-md p-4">
          <a 
            :href="item.dados.url" 
            target="_blank" 
            rel="noopener noreferrer"
            class="external-link d-inline-flex align-items-center"
          >
            <span>{{ item.dados.titulo }}</span>
            <i class="fas fa-external-link-alt ms-2 small"></i>
          </a>
        </div>
      </div>
      
      <!-- Aspas -->
      <div v-else-if="item.tipo === 'aspas'" class="quote-content">
        <div class="sus-card-info border-acessivel rounder-md p-4">
          <blockquote class="blockquote mb-0">
            <p class="mb-0" v-html="item.dados"></p>
          </blockquote>
        </div>
      </div>
      
      <!-- Tipo desconhecido -->
      <div v-else class="unknown-content">
        <div class="alert alert-warning">
          <i class="fas fa-exclamation-triangle me-2"></i>
          Tipo de conteúdo não suportado: {{ item.tipo }}
        </div>
      </div>
      
    </div>
  </div>
</template>

<script setup>
defineProps({
  conteudo: {
    type: Array,
    required: true,
    default: () => []
  }
})
</script>

<style scoped>
.content-item {
  transition: opacity 0.3s ease;
}

.content-item:hover {
  opacity: 0.95;
}

.external-link {
  color: var(--color-primary, #1351b4);
  text-decoration: none;
  font-weight: 500;
}

.external-link:hover {
  color: var(--color-primary-dark, #0c3269);
  text-decoration: underline;
}

.blockquote {
  border-left: 4px solid var(--color-primary, #1351b4);
  padding-left: 1rem;
  font-style: italic;
  color: var(--color-text-secondary, #6c757d);
}

.border-acessivel {
  border: 1px solid var(--border-color, #dee2e6);
}

.img-fluid {
  max-width: 100%;
  height: auto;
}

.text-muted {
  color: var(--color-text-secondary, #6c757d) !important;
  font-size: small;
}
</style>
