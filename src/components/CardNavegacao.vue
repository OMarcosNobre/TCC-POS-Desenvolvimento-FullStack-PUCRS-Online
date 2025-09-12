<template>
  <div id="sus-card" class="sus-card h-fixed border-acessivel text-center text-sm-left rounder-md col-12 col-sm-6 col-md-4 col-lg-3 p-3">
    <div class="card-header d-flex align-items-center pt-0 pb-2 px-0">
      <span class="sus-avatar mr-2">
        <span class="sus-icone">
          <i :class="card.icon" aria-hidden="true"></i>
        </span>
      </span>
      <div class="text-weight-semi-bold text-up-02">{{ card.titulo }}</div>
    </div>
    <div class="card-content py-2 px-0 d-flex justify-content-end">
      <p class="m-0">{{ card.descricao }}</p>
    </div>
    <span class="line-separator my-2"></span>    
    <div class="card-footer pt-2 pb-0 px-0 d-flex justify-content-end align-items-center">
      <router-link class="br-button" :to="card.link" type="button">
        Mais Detalhes
      </router-link>
    </div>
  </div>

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
      descricao: ''
    })
  }
});
</script>

<style scoped>

</style>
