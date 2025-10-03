<template>
  <div class="skeleton-loader" :class="type">
    <div v-if="type === 'card'" class="skeleton-card">
      <div class="skeleton-image"></div>
      <div class="skeleton-content">
        <div class="skeleton-title"></div>
        <div class="skeleton-text"></div>
        <div class="skeleton-text short"></div>
      </div>
    </div>
    
    <div v-else-if="type === 'text'" class="skeleton-text-container">
      <div v-for="n in lines" :key="n" class="skeleton-text" :class="{ 'short': n === lines && shortLastLine }"></div>
    </div>
    
    <div v-else-if="type === 'menu'" class="skeleton-menu">
      <div v-for="n in lines" :key="n" class="skeleton-menu-item"></div>
    </div>
    
    <div v-else-if="type === 'breadcrumb'" class="skeleton-breadcrumb">
      <div class="skeleton-breadcrumb-item"></div>
      <div class="skeleton-breadcrumb-separator"></div>
      <div class="skeleton-breadcrumb-item short"></div>
      <div class="skeleton-breadcrumb-separator"></div>
      <div class="skeleton-breadcrumb-item shorter"></div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  type: {
    type: String,
    default: 'text',
    validator: (value) => ['card', 'text', 'menu', 'breadcrumb'].includes(value)
  },
  lines: {
    type: Number,
    default: 3
  },
  shortLastLine: {
    type: Boolean,
    default: true
  }
})
</script>

<style scoped>
.skeleton-loader {
  width: 100%;
}

/* Animação base para todos os elementos skeleton */
.skeleton-card,
.skeleton-image,
.skeleton-title,
.skeleton-text,
.skeleton-menu-item,
.skeleton-breadcrumb-item,
.skeleton-breadcrumb-separator {
  background: linear-gradient(90deg, var(--color-sus-border) 25%, var(--color-sus-hover) 50%, var(--color-sus-border) 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  border-radius: 4px;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

/* Card skeleton */
.skeleton-card {
  border: 1px solid var(--color-sus-border);
  border-radius: 8px;
  overflow: hidden;
}

.skeleton-image {
  height: 160px;
  width: 100%;
}

.skeleton-content {
  padding: 1rem;
}

.skeleton-title {
  height: 1.5rem;
  width: 70%;
  margin-bottom: 0.75rem;
}

.skeleton-text {
  height: 1rem;
  width: 100%;
  margin-bottom: 0.5rem;
}

.skeleton-text.short {
  width: 60%;
}

.skeleton-text.shorter {
  width: 40%;
}

/* Text skeleton */
.skeleton-text-container {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

/* Menu skeleton */
.skeleton-menu {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.skeleton-menu-item {
  height: 3rem;
  width: 100%;
  border-radius: 4px;
}

/* Breadcrumb skeleton */
.skeleton-breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0;
}

.skeleton-breadcrumb-item {
  height: 1rem;
  width: 80px;
}

.skeleton-breadcrumb-item.short {
  width: 60px;
}

.skeleton-breadcrumb-item.shorter {
  width: 40px;
}

.skeleton-breadcrumb-separator {
  height: 1rem;
  width: 8px;
}
</style>
