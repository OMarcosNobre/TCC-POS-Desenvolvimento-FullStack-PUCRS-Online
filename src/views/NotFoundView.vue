<template>
  <div class="not-found-view my-5">
    <div class="container">
      <div class="sus-card-info border-acessivel rounder-md p-4 p-md-5 text-center">
        <h1 class="display-1 fw-bold">404</h1>
        <h2 class="mb-4">Página não encontrada</h2>
        <p class="lead mb-4">A página que você está procurando não existe ou foi movida.</p>
        <router-link to="/" class="btn btn-primary btn-lg">Voltar para a página inicial</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
// Nenhuma lógica de script necessária para este componente simples.
</script>

<style scoped>
.not-found-view {
  display: flex;
  align-items: center;
}
.display-1 {
  font-size: 6rem;
  color: var(--color-primary, #1351b4);
}
</style>
