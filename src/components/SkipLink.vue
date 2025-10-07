<template>
  <a 
    href="#main-content" 
    class="skip-link"
    @click="handleSkipLink"
  >
    Pular para o conteúdo principal
  </a>
</template>

<script setup>
import { onMounted } from 'vue'

const handleSkipLink = (event) => {
  event.preventDefault()
  
  const mainContent = document.getElementById('main-content')
  if (mainContent) {
    // Adicionar tabindex para garantir que seja focável
    if (!mainContent.hasAttribute('tabindex')) {
      mainContent.setAttribute('tabindex', '-1')
    }
    
    // Focar no conteúdo principal
    mainContent.focus()
    
    // Remover o tabindex após perder o foco
    mainContent.addEventListener('blur', () => {
      mainContent.removeAttribute('tabindex')
    }, { once: true })
  }
}

onMounted(() => {
  // Garantir que o elemento existe no DOM
  console.log('SkipLink component mounted')
})
</script>

<style scoped>
.skip-link {
  position: absolute;
  top: -100px;
  left: -100px;
  background: var(--color-sus-default);
  color: white;
  padding: 8px 16px;
  text-decoration: none;
  border-radius: 0 0 4px 4px;
  z-index: 9998;
  transition: top 0.3s ease, left 0.3s ease;
  font-weight: 600;
  opacity: 0;
  pointer-events: none;
}

.skip-link:focus {
  top: 0;
  left: 6px;
  opacity: 1;
  pointer-events: auto;
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}
</style>
