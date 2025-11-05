<template>
  <!-- Render with container if not nested -->
  <div v-if="!isNested" class="content-renderer">
    <div class="sus-card-info border-acessivel rounder-md p-4">
      <!-- Render the main header if title is provided -->
      <ContentHeader v-if="title" :title="title" :icon="icon" />

      <template v-for="(item, index) in conteudo" :key="index">

        <!-- Texto -->
        <div v-if="item.tipo === 'texto'" class="content-item text-content sus-card-info my-1 meneleu">
          <div v-for="(paragrafo, pIndex) in item.dados" :key="pIndex" class="card-info-text-block mb-1">
            <p class="mx-0 my-0 px-0 py-0" v-html="paragrafo"></p>
          </div>
        </div>

        <!-- Imagem -->
        <div v-else-if="item.tipo === 'imagem'" class="content-item image-content mb-4 text-center">
          <img :src="item.dados.src"
            :alt="Array.isArray(item.dados.alt) ? item.dados.alt.join(' ') : (item.dados.alt || '')"
            class="img-fluid rounded shadow" />

          <div v-if="item.dados.descricao || item.dados.fonte" class="image-caption text-muted text-left mt-2 small">
            <p v-if="item.dados.descricao" class="mb-1" v-html="item.dados.descricao"></p>
            <p v-if="item.dados.fonte" class="mb-0"><em>Fonte: {{ item.dados.fonte }}</em></p>
          </div>
        </div>

        <!-- Galeria de Imagens -->
        <div v-else-if="item.tipo === 'galeria_imagens'" class="content-item gallery-content mb-0">
          <ImageGallery :images="item.dados" />
        </div>

        <!-- Lista -->
        <div v-else-if="item.tipo === 'lista' && item.dados.itens && item.dados.itens.length > 0"
          class="content-item list-content my-0 ">
          <h4 v-if="item.dados.titulo" class="mb-3 mt-0">{{ item.dados.titulo }}</h4>
          <ul class="mb-0">
            <li v-for="(listItem, itemIndex) in item.dados.itens" :key="itemIndex" class="mb-2">
              <p class="mb-0" v-html="listItem"></p>
            </li>
          </ul>
        </div>

        <!-- Link -->
        <div v-else-if="item.tipo === 'link'" class="content-item link-content mb-1">
          <a :href="item.dados.url" target="_blank" rel="noopener noreferrer"
            class="external-link d-inline-flex align-items-center">
            <span>{{ item.dados.titulo }}</span>
            <i class="fas fa-external-link-alt ms-2 small"></i>
          </a>
        </div>

        <!-- Aspas -->
        <div v-else-if="item.tipo === 'aspas'" class="content-item quote-content mb-1">
          <blockquote class="blockquote mb-0">
            <p class="mb-0" v-html="item.dados"></p>
          </blockquote>
        </div>

        <!-- Quadro (Nova Implementação) -->
        <div v-else-if="item.tipo === 'quadro'" class="content-item quadro-content mb-0">
          <div class="quadro-container border rounded p-3 bg-light">
            <!-- Cabeçalho do Quadro com Ícone -->
            <div v-if="item.dados.titulo" class="quadro-header border-bottom pb-2 mb-3 d-flex align-items-center">
              <!-- SVG Icon -->
              <span v-if="item.dados.icone && isSvgIcon(item.dados.icone)" class="svg-icon-container me-2 mr-2">
                <img :src="item.dados.icone" 
                     :alt="item.dados.titulo"
                     class="svg-icon">
              </span>
              <!-- Font Awesome Icon -->
              <i v-else-if="item.dados.icone" :class="[item.dados.icone, 'me-2', 'text-primary']"></i>
              <h4 class="quadro-title mb-0 fw-bold">{{ item.dados.titulo }}</h4>
            </div>

            <!-- Conteúdo Rico do Quadro (Renderização Recursiva) -->
            <div v-if="item.dados.conteudo && item.dados.conteudo.length > 0" class="quadro-body">
              <ContentRenderer :conteudo="item.dados.conteudo" :is-nested="true" />
            </div>

          <!-- Rodapé do Quadro (Fonte/Autor) -->
          <div v-if="item.dados.alt && item.dados.alt.length > 0"
            class="quadro-alt border-top pt-2 mt-3 text-muted small">
            <template v-if="Array.isArray(item.dados.alt)">
              <p v-for="(line, lineIndex) in item.dados.alt" :key="lineIndex" class="mb-0">{{ line }}</p>
            </template>
            <p v-else class="mb-0">{{ item.dados.alt }}</p>
          </div>

          <!-- Fonte do Quadro (Novo) - Após o Alt -->
          <div v-if="item.dados.fonte && item.dados.fonte.length > 0" 
               class="quadro-fonte border-top pt-2 mt-3 text-muted small">
            <template v-if="Array.isArray(item.dados.fonte)">
              <div v-for="(line, lineIndex) in item.dados.fonte" :key="lineIndex" 
                   class="mb-1" v-html="line"></div>
            </template>
            <div v-else v-html="item.dados.fonte"></div>
          </div>
          </div>
        </div>

        <!-- Tipo desconhecido -->
        <div v-else-if="!['texto', 'imagem', 'galeria_imagens', 'lista', 'link', 'aspas', 'quadro'].includes(item.tipo)"
          class="content-item unknown-content mb-1">
          <div class="alert alert-warning">
            <i class="fas fa-exclamation-triangle me-2"></i>
            Tipo de conteúdo não suportado: {{ item.tipo }}
          </div>
        </div>

      </template>
    </div>
  </div>
  <!-- Render WITHOUT container if nested -->
  <template v-else>
    <template v-for="(item, index) in conteudo" :key="index">

      <!-- Texto -->
      <div v-if="item.tipo === 'texto'" class="content-item text-content mb-1 mt-1">
        <div v-for="(paragrafo, pIndex) in item.dados" :key="pIndex" class="card-info-text-block mb-1">
          <p class="mx-0 mb-0 px-0 py-0" v-html="paragrafo"></p>
        </div>
      </div>

      <!-- Imagem -->
      <div v-else-if="item.tipo === 'imagem'" class="content-item image-content mb-4 text-center">
        <img :src="item.dados.src"
          :alt="Array.isArray(item.dados.alt) ? item.dados.alt.join(' ') : (item.dados.alt || '')"
          class="img-fluid rounded shadow" />

        <div v-if="item.dados.descricao || item.dados.fonte" class="image-caption text-muted text-left mt-2 small">
          <p v-if="item.dados.descricao" class="mb-1" v-html="item.dados.descricao"></p>
          <p v-if="item.dados.fonte" class="mb-0"><em>Fonte: {{ item.dados.fonte }}</em></p>
        </div>
      </div>

      <!-- Galeria de Imagens -->
      <div v-else-if="item.tipo === 'galeria_imagens'" class="content-item gallery-content mb-4">
        <ImageGallery :images="item.dados" />
      </div>

      <!-- Lista b -->
      <div v-else-if="item.tipo === 'lista' && item.dados.itens && item.dados.itens.length > 0"
        class="content-item list-content mb-1 mt-0">
        <h4 v-if="item.dados.titulo" class="mb-3">{{ item.dados.titulo }}</h4>
        <ul class="mb-0">
          <li v-for="(listItem, itemIndex) in item.dados.itens" :key="itemIndex" class="mb-2">
            <p class="mb-0" v-html="listItem"></p>
          </li>
        </ul>
      </div>

      <!-- Link -->
      <div v-else-if="item.tipo === 'link'" class="content-item link-content mb-1">
        <a :href="item.dados.url" target="_blank" rel="noopener noreferrer"
          class="external-link d-inline-flex align-items-center">
          <span>{{ item.dados.titulo }}</span>
          <i class="fas fa-external-link-alt ms-2 small"></i>
        </a>
      </div>

      <!-- Aspas -->
      <div v-else-if="item.tipo === 'aspas'" class="content-item quote-content mb-1">
        <blockquote class="blockquote mb-0">
          <p class="mb-0" v-html="item.dados"></p>
        </blockquote>
      </div>

      <!-- Quadro (Nova Implementação) -->
      <div v-else-if="item.tipo === 'quadro'" class="content-item quadro-content mb-4">
        <div class="quadro-container border rounded p-3 bg-light">
          <!-- Cabeçalho do Quadro com Ícone -->
          <div v-if="item.dados.titulo" class="quadro-header border-bottom pb-2 mb-3 d-flex align-items-center">
            <!-- SVG Icon -->
            <span v-if="item.dados.icone && isSvgIcon(item.dados.icone)" class="svg-icon-container me-2 mr-2">
              <img :src="item.dados.icone" 
                   :alt="item.dados.titulo"
                   class="svg-icon">
            </span>
            <!-- Font Awesome Icon -->
            <i v-else-if="item.dados.icone" :class="[item.dados.icone, 'me-2', 'text-primary']"></i>
            <h4 class="quadro-title mb-0 fw-bold">{{ item.dados.titulo }}</h4>
          </div>

          <!-- Conteúdo Rico do Quadro (Renderização Recursiva) -->
          <div v-if="item.dados.conteudo && item.dados.conteudo.length > 0" class="quadro-body">
            <ContentRenderer :conteudo="item.dados.conteudo" :is-nested="true" />
          </div>

          <!-- Rodapé do Quadro (Fonte/Autor) -->
          <div v-if="item.dados.alt && item.dados.alt.length > 0"
            class="quadro-alt border-top pt-2 mt-3 text-muted small">
            <template v-if="Array.isArray(item.dados.alt)">
              <p v-for="(line, lineIndex) in item.dados.alt" :key="lineIndex" class="mb-0">{{ line }}</p>
            </template>
            <p v-else class="mb-0">{{ item.dados.alt }}</p>
          </div>

          <!-- Fonte do Quadro (Novo) - Após o Alt -->
          <div v-if="item.dados.fonte && item.dados.fonte.length > 0" 
               class="quadro-fonte border-top pt-2 mt-3 text-muted small">
            <template v-if="Array.isArray(item.dados.fonte)">
              <div v-for="(line, lineIndex) in item.dados.fonte" :key="lineIndex" 
                   class="mb-1" v-html="line"></div>
            </template>
            <div v-else v-html="item.dados.fonte"></div>
          </div>
        </div>
      </div>

      <!-- Tipo desconhecido -->
      <div v-else-if="!['texto', 'imagem', 'galeria_imagens', 'lista', 'link', 'aspas', 'quadro'].includes(item.tipo)"
        class="content-item unknown-content mb-1">
        <div class="alert alert-warning">
          <i class="fas fa-exclamation-triangle me-2"></i>
          Tipo de conteúdo não suportado: {{ item.tipo }}
        </div>
      </div>

    </template>
  </template>
</template>

<script setup>
import ContentHeader from './ContentHeader.vue';
import ImageGallery from './ImageGallery.vue';

// Função auxiliar para detectar tipo de ícone
const isSvgIcon = (icon) => {
  return icon && (icon.endsWith('.svg') || icon.startsWith('/images/'));
};

defineProps({
  conteudo: {
    type: Array,
    required: true,
    default: () => []
  },
  isNested: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: null
  },
  icon: {
    type: String,
    default: null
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

.quadro-header i {
  font-size: 1.5rem;
  height: 40px;
  width: 40px;
  min-width: 40px;
  background-color: var(--color-sus-default);
  color: var(--color-sus-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  margin-right: 8px;
}

/* Estilos para a fonte do quadro */
.quadro-fonte {
  font-style: italic;
  color: var(--color-text-secondary, #6c757d);
  font-size: 0.875rem;
  border-top: 1px solid var(--border-separador);
}

.quadro-fonte h9 {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-sus-text);
  margin-bottom: 0.25rem;
}
</style>
