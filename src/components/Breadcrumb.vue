<template>
  <nav class="breadcrumb" aria-label="breadcrumb">
    <ol class="br-breadcrumb">
      <li v-for="(item, index) in items" :key="index" class="crumb">
        <router-link 
          v-if="item.to" 
          :to="item.to" 
          class="crumb-link"
        >
          {{ item.title }}
        </router-link>
        <span v-else class="crumb-current" aria-current="page">
          {{ item.title }}
        </span>
      </li>
    </ol>
  </nav>
</template>

<script setup>
defineProps({
  items: {
    type: Array,
    required: true,
    default: () => []
  }
})
</script>

<style scoped>
.breadcrumb {
  margin-bottom: 1.5rem;
}

.br-breadcrumb {
  display: flex;
  align-items: center;
  list-style: none;
  padding: 0;
  margin: 0;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.crumb {
  display: flex;
  align-items: center;
  color: var(--color-sus-text);
  font-size: 0.9rem;
}

.crumb:not(:last-child)::after {
  content: "›";
  margin-left: 0.5rem;
  color: var(--color-sus-medium);
}

.crumb-link {
  color: var(--color-sus-default);
  text-decoration: none;
  transition: color 0.3s ease;
}

.crumb-link:hover {
  color: var(--color-sus-dark);
  text-decoration: underline;
}

.crumb-current {
  color: var(--color-sus-text);
  font-weight: 600;
}

/* Responsividade */
@media (max-width: 768px) {
  .br-breadcrumb {
    font-size: 0.8rem;
  }
  
  .crumb:not(:last-child)::after {
    margin-left: 0.25rem;
  }
}
</style>
