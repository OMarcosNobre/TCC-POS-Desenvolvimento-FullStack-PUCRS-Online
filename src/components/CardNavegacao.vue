<template>
  <!-- Link externo (hiperlink) -->
  <a 
    v-if="card.hiperlink"
    :href="card.hiperlink"
    id="sus-card"
    class="sus-card h-fixed border-acessivel text-center text-sm-left rounder-md col-12 col-sm-6 col-md-4 col-lg-3 p-3"
    type="button"
  >
    <div class="card-header d-flex align-items-center pt-0 pb-2 px-0">
      <span class="sus-avatar mr-2">
        <span class="sus-icone">
          <i :class="card.icon" aria-hidden="true"></i>
        </span>
      </span>
      <div class="text-weight-semi-bold text-up-02">{{ card.titulo }}</div>
    </div>
    <div v-if="card.descricao" class="card-content py-2 px-0 d-flex justify-content-end">
      <p class="m-0">{{ card.descricao }}</p>
    </div>
    <span class="line-separator my-2"></span>
    <div class="card-footer pt-2 pb-0 px-0 d-flex justify-content-end align-items-center">
      <a 
        :href="card.hiperlink"
        class="br-button"
        type="button"
      >
        Mais Detalhes
      </a>
    </div>
  </a>

  <!-- Link interno (router-link) -->
  <router-link 
    v-else
    :to="card.link"
    id="sus-card"
    class="sus-card h-fixed border-acessivel text-center text-sm-left rounder-md col-12 col-sm-6 col-md-4 col-lg-3 p-3"
    type="button"
  >
    <div class="card-header d-flex align-items-center pt-0 pb-2 px-0">
      <span class="sus-avatar mr-2">
        <span class="sus-icone">
          <i :class="card.icon" aria-hidden="true"></i>
        </span>
      </span>
      <div class="text-weight-semi-bold text-up-02">{{ card.titulo }}</div>
    </div>
    <div v-if="card.descricao" class="card-content py-2 px-0 d-flex justify-content-end">
      <p class="m-0">{{ card.descricao }}</p>
    </div>
    <span class="line-separator my-2"></span>
    <div class="card-footer pt-2 pb-0 px-0 d-flex justify-content-end align-items-center">
      <router-link 
        :to="card.link"
        class="br-button"
        type="button"
      >
        Mais Detalhes
      </router-link>
    </div>
  </router-link>
</template>

<script setup>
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

/* Remove o efeito de hover que escurece o card */
</style>
