<template>
  <div class="content-renderer">
    <div class="sus-card-info border-acessivel rounder-md p-4">
      <div v-for="(item, index) in conteudo" :key="index" class="content-item">
        
        <!-- Texto -->
        <div v-if="item.tipo === 'texto'" class="text-content mb-1">
          <div v-for="(paragrafo, pIndex) in item.dados" :key="pIndex" class="card-info-text-block">
            <p class="mx-0 mb-3 px-0 py-0" v-html="paragrafo"></p>
          </div>
        </div>
        
        <!-- Imagem -->
        <div v-else-if="item.tipo === 'imagem'" class="image-content mb-4 text-center">
          <img 
            :src="item.dados.src" 
            :alt="Array.isArray(item.dados.alt) ? item.dados.alt[0] : (item.dados.alt || 'Imagem ilustrativa')" 
            class="img-fluid rounded shadow"
            :aria-label="Array.isArray(item.dados.alt) ? item.dados.alt[0] : (item.dados.alt || 'Imagem ilustrativa')"
          />
          <p v-if="item.dados.alt && (Array.isArray(item.dados.alt) ? item.dados.alt.length > 0 : item.dados.alt)" class="text-muted text-left mt-2 small">
            {{ Array.isArray(item.dados.alt) ? item.dados.alt.join('<br>') : item.dados.alt }}
          </p>
        </div>
        
        <!-- Lista -->
        <div v-else-if="item.tipo === 'lista'" class="list-content mb-1">
          <h4 v-if="item.dados.titulo" class="mb-3">{{ item.dados.titulo }}</h4>
          <ul class="mb-0">
            <li v-for="(listItem, itemIndex) in item.dados.itens" :key="itemIndex" class="mb-2">
              <p class="mb-0" v-html="listItem"></p>
            </li>
          </ul>
        </div>
        
        <!-- Link -->
        <div v-else-if="item.tipo === 'link'" class="link-content mb-1">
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
        
        <!-- Aspas -->
        <div v-else-if="item.tipo === 'aspas'" class="quote-content mb-1">
          <blockquote class="blockquote mb-0">
            <p class="mb-0" v-html="item.dados"></p>
          </blockquote>
        </div>
        
        <!-- Tipo desconhecido -->
        <div v-else class="unknown-content mb-1">
          <div class="alert alert-warning">
            <i class="fas fa-exclamation-triangle me-2"></i>
            Tipo de conteúdo não suportado: {{ item.tipo }}
          </div>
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
.content-renderer {
  margin-bottom: 2rem;
}

.content-item {
  margin: 0rem;
}

.content-item:last-child {
  margin-bottom: 0 !important;
}

.content-item:last-child > div:last-child {
  margin-bottom: 0 !important;
}

.external-link {
  color: var(--color-primary, #1351b4);
  text-decoration: none;
  font-weight: 500;
  transition: all 0.2s ease;
}

.external-link:hover {
  color: var(--color-primary-dark, #0c3269);
  text-decoration: underline;
  transform: translateY(-1px);
}

.blockquote {
  border-left: 4px solid var(--blue-button-color-isopen);
  font-style: italic;
  color: var(--color-text-secondary, #6c757d);
  background-color: var(--color-sus-aspas);
  margin: 0;
  border-radius: 6px;
  position: relative;
}

.border-acessivel {
  border: 1px solid var(--border-color, #dee2e6);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.img-fluid {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
}

.text-muted {
  color: var(--color-text-secondary, #6c757d) !important;
  font-size: 0.875rem;
  font-style: italic;
}


/* Melhor espaçamento para elementos sequenciais */
.text-content + .image-content,
.image-content + .text-content,
.text-content + .list-content,
.list-content + .text-content,
.text-content + .link-content,
.link-content + .text-content {
  margin-top: 1.5rem;
}

/* Remover padding extra das listas */
.list-content ul {
  padding-left: 1rem; /* Reduzindo o padding padrão */
}

.list-content li {
  line-height: 1.6;
  margin-bottom: 0.5rem;
}

.list-content li:last-child {
  margin-bottom: 0;
}
</style>
