<template>
  <div v-if="title" class="custom-header border-bottom pb-2 mb-0 d-flex align-items-center">
    <!-- SVG Icon -->
    <span v-if="icon && isSvgIcon(icon)" class="svg-icon-container me-2 mr-2">
      <img :src="icon" 
           :alt="title"
           class="svg-icon">
    </span>
    <!-- Font Awesome Icon -->
    <i v-else-if="icon" :class="[icon, 'me-2']"></i>
    <h4 class="custom-title mb-0 fw-bold">{{ title }}</h4>
  </div>
</template>

<script setup>
// Função auxiliar para detectar tipo de ícone
const isSvgIcon = (icon) => {
  return icon && (icon.endsWith('.svg') || icon.startsWith('/images/'));
};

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
.custom-header i {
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
  margin-right: 8px; /* Corresponde a me-2 do bootstrap */
}

</style>
