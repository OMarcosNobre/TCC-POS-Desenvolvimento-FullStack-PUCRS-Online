<template>
  <div class="loading-spinner" :class="{ 'small': size === 'small', 'large': size === 'large' }">
    <div class="spinner" aria-label="Carregando..."></div>
    <span v-if="text" class="loading-text">{{ text }}</span>
  </div>
</template>

<script setup>
defineProps({
  size: {
    type: String,
    default: 'medium',
    validator: (value) => ['small', 'medium', 'large'].includes(value)
  },
  text: {
    type: String,
    default: ''
  }
})
</script>

<style scoped>
.loading-spinner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  gap: 0.5rem;
}

.spinner {
  width: 2rem;
  height: 2rem;
  border: 2px solid var(--color-sus-border);
  border-top: 2px solid var(--color-sus-default);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.loading-spinner.small .spinner {
  width: 1rem;
  height: 1rem;
  border-width: 1px;
}

.loading-spinner.large .spinner {
  width: 3rem;
  height: 3rem;
  border-width: 3px;
}

.loading-text {
  color: var(--color-sus-text-secondary);
  font-size: 0.875rem;
  text-align: center;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>
