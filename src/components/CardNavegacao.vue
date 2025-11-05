<template>
  <!-- Link externo (hiperlink) -->
  <a 
    v-if="card.hiperlink"
    :href="card.hiperlink"
    id="sus-card"
    class="sus-card h-fixed border-acessivel text-center text-sm-left rounder-md col-12 col-sm-6 col-md-4 col-lg-3 p-3"
  >
    <div class="card-header d-flex align-items-center pt-0 pb-2 px-0">
      <span class="sus-avatar mr-2">
        <span class="sus-icone">
          <!-- SVG Icon -->
          <span v-if="isSvgIcon(card.icon)" class="svg-icon-container">
            <img :src="card.icon" 
                 :alt="card.titulo"
                 class="svg-icon">
          </span>
          <!-- Font Awesome Icon -->
          <i v-else :class="card.icon" aria-hidden="true"></i>
        </span>
      </span>
      <div class="text-weight-semi-bold text-up-02">{{ card.titulo }}</div>
    </div>
    <div v-if="card.descricao" class="card-content py-2 px-0 d-flex justify-content-end">
      <p class="m-0">{{ card.descricao }}</p>
    </div>
    <span class="line-separator my-2"></span>
    <div class="card-footer pt-2 pb-0 px-0 d-flex justify-content-end align-items-center">
      <span class="br-button">
        Mais Detalhes
      </span>
    </div>
  </a>

  <!-- Link interno (router-link) -->
  <router-link 
    v-else
    :to="card.link"
    id="sus-card"
    class="sus-card h-fixed border-acessivel text-center text-sm-left rounder-md col-12 col-sm-6 col-md-4 col-lg-3 p-3"
  >
    <div class="card-header d-flex align-items-center pt-0 pb-2 px-0">
      <span class="sus-avatar mr-2">
        <span class="sus-icone">
          <!-- SVG Icon -->
          <span v-if="isSvgIcon(card.icon)" class="svg-icon-container">
            <img :src="card.icon" 
                 :alt="card.titulo"
                 class="svg-icon">
          </span>
          <!-- Font Awesome Icon -->
          <i v-else :class="card.icon" aria-hidden="true"></i>
        </span>
      </span>
      <div class="text-weight-semi-bold text-up-02">{{ card.titulo }}</div>
    </div>
    <div v-if="card.descricao" class="card-content py-2 px-0 d-flex justify-content-end">
      <p class="m-0">{{ card.descricao }}</p>
    </div>
    <span class="line-separator my-2"></span>
    <div class="card-footer pt-2 pb-0 px-0 d-flex justify-content-end align-items-center">
      <span class="br-button">
        Mais Detalhes
      </span>
    </div>
  </router-link>
</template>

<script setup>
// Função auxiliar para detectar tipo de ícone
const isSvgIcon = (icon) => {
  return icon && (icon.endsWith('.svg') || icon.startsWith('/images/'));
};

const isFontAwesome = (icon) => {
  return icon && icon.startsWith('fas fa-');
};

defineProps({
  card: {
    type: Object,
    required: true,
    default: () => ({
      id: '',
      titulo: '',
      icon: '',
      link: '/',
      descricao: '',
      hiperlink: ''
    })
  }
});
</script>

<style scoped>
.sus-card {
  text-decoration: none;
  color: inherit;
  display: block;
  transition: all 0.3s ease;
  cursor: pointer;
}

.sus-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.sus-card:hover .br-button {
  background-color: var(--color-sus-default);
  color: var(--color-sus-bg)
}

/* Quando o mouse está sobre o botão, mantém a mesma cor */
.sus-card:hover .br-button:hover {
  background-color: var(--color-sus-default);
    color: var(--color-sus-bg)
}

.card-header,
.card-content,
.card-footer {
  pointer-events: none;
}

.br-button {
  pointer-events: auto;
  cursor: pointer;
  transition: all 0.3s ease;
}

.main-content a{
  text-decoration: none;
  background-color: var(--color-sus-bg);
  cursor: pointer;
}

a:not(:disabled):active {
  background-image: none;
}

a:not(:disabled):hover {
  background-image: none;
}
</style>
