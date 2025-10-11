<template>
  <div v-if="title" class="content-header border-bottom pb-3 mb-4 d-flex align-items-center">
    <i v-if="icon" :class="[icon, 'me-3']"></i>
    <h2 class="content-title mb-0 fw-bold">{{ title }}</h2>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    default: null
  }
});
</script>

<style scoped>
.content-header {
  color: var(--color-primary-darken, #003366);
}

.content-header i {
  font-size: 2rem;
  height: 50px;
  width: 50px;
  background-color: var(--color-sus-default);
  color: var(--color-sus-bg);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
}

.content-title {
  font-size: 2.25rem;
  line-height: 1.2;
}

/* Ajustes para telas menores */
@media (max-width: 767.98px) {
  .content-header i {
    font-size: 1.5rem;
    height: 40px;
    width: 40px;
    border-radius: 8px;
  }
  .content-title {
    font-size: 1.75rem;
  }
}
</style>
