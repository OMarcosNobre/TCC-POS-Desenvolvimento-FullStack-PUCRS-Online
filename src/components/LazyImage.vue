<template>
  <div class="lazy-image-container" :class="{ 'loaded': isLoaded, 'error': hasError }">
    <!-- Placeholder enquanto carrega -->
    <div v-if="!isLoaded && !hasError" class="image-placeholder">
      <div class="placeholder-content">
        <i class="fas fa-image"></i>
        <span>Carregando imagem...</span>
      </div>
    </div>
    
    <!-- Imagem real -->
    <img
      v-show="isLoaded && !hasError"
      :src="src"
      :alt="alt"
      :class="imgClass"
      :style="imgStyle"
      @load="onImageLoad"
      @error="onImageError"
      loading="lazy"
    />
    
    <!-- Fallback em caso de erro -->
    <div v-if="hasError" class="image-error">
      <div class="error-content">
        <i class="fas fa-exclamation-circle"></i>
        <span>Erro ao carregar imagem</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  src: {
    type: String,
    required: true
  },
  alt: {
    type: String,
    default: ''
  },
  imgClass: {
    type: String,
    default: ''
  },
  imgStyle: {
    type: Object,
    default: () => ({})
  },
  threshold: {
    type: Number,
    default: 0.1
  }
})

const isLoaded = ref(false)
const hasError = ref(false)
const isInViewport = ref(false)

const onImageLoad = () => {
  isLoaded.value = true
  hasError.value = false
}

const onImageError = () => {
  hasError.value = true
  isLoaded.value = false
}

// Observador de interseção para lazy loading
let observer = null

onMounted(() => {
  // Se o navegador não suporta IntersectionObserver, carrega imediatamente
  if (!('IntersectionObserver' in window)) {
    isInViewport.value = true
    return
  }

  const container = document.querySelector('.lazy-image-container')
  if (!container) return

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          isInViewport.value = true
          observer.unobserve(container)
        }
      })
    },
    {
      threshold: props.threshold,
      rootMargin: '50px' // Carrega 50px antes de entrar na viewport
    }
  )

  observer.observe(container)
})
</script>

<style scoped>
.lazy-image-container {
  position: relative;
  overflow: hidden;
}

.image-placeholder,
.image-error {
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-sus-light);
  border: 1px solid var(--border-default);
  border-radius: 4px;
  min-height: 100px;
  color: var(--color-sus-text);
}

.placeholder-content,
.error-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-align: center;
}

.placeholder-content i,
.error-content i {
  font-size: 2rem;
  opacity: 0.6;
}

.placeholder-content span,
.error-content span {
  font-size: 0.9rem;
  opacity: 0.8;
}

.image-error {
  background-color: #ffe6e6;
  border-color: #ffcccc;
}

.image-error .error-content i {
  color: #dc3545;
}

img {
  width: 100%;
  height: auto;
  transition: opacity 0.3s ease;
}

.lazy-image-container:not(.loaded) img {
  opacity: 0;
}

.lazy-image-container.loaded img {
  opacity: 1;
}

/* Animações suaves */
.lazy-image-container {
  transition: all 0.3s ease;
}

.image-placeholder,
.image-error {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
