<template>
  <div class="image-gallery" :class="galleryClass">
    <div v-for="(image, index) in images" :key="index" class="gallery-item">
      <img :src="image.src" :alt="image.alt || ''" class="img-fluid rounded shadow" />
      <div v-if="image.descricao || image.fonte" class="image-caption text-muted text-left mt-2 small">
        <p v-if="image.descricao" class="mb-1" v-html="image.descricao"></p>
        <p v-if="image.fonte" class="mb-0"><em>Fonte: {{ image.fonte }}</em></p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  images: {
    type: Array,
    required: true,
    default: () => []
  }
});

const galleryClass = computed(() => {
  const count = props.images.length;
  if (count === 1) {
    return 'gallery-1-col';
  }
  if (count === 2) {
    return 'gallery-2-col';
  }
  return 'gallery-3-col';
});
</script>

<style scoped>
.image-gallery {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem; /* Espaçamento entre as imagens */
  margin-bottom: 1rem;
}

.gallery-item {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.gallery-item img {
  width: 100%;
  height: auto;
  object-fit: cover;
}

.image-caption {
  font-size: 0.875rem;
  font-style: italic;
}

/* Layout para telas grandes */
.gallery-1-col .gallery-item {
  width: 100%;
}

.gallery-2-col .gallery-item {
  width: calc(50% - 0.5rem);
}

.gallery-3-col .gallery-item {
  width: calc(33.333% - 0.67rem);
}

/* Layout para telas pequenas (<= 768px) */
@media (max-width: 768px) {
  .gallery-1-col .gallery-item,
  .gallery-3-col .gallery-item { /* 1 ou 3+ imagens viram coluna única */
    width: 100%;
  }

  .gallery-2-col .gallery-item { /* 2 imagens continuam com 50% */
    width: calc(50% - 0.5rem);
  }
}
</style>
