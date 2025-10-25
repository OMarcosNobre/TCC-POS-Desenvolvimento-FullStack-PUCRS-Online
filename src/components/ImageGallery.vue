<template>
  <div class="image-gallery-container mb-0">
    <div class="image-gallery" :class="galleryClass">
      <div v-for="(image, index) in images.images" :key="index" class="gallery-item">
        <img :src="image.src" :alt="image.alt || ''" class="img-fluid rounded shadow border-acessivel rounder-md" />
        <div v-if="image.descricao || image.fonte" class="image-caption text-muted text-left mt-2 small">
          <p v-if="image.descricao" class="mb-1" v-html="image.descricao"></p>
          <p v-if="image.fonte" class="mb-0"><em>Fonte: {{ image.fonte }}</em></p>
        </div>
      </div>
    </div>

    <div v-if="images.descricaoGaleria || images.fonteGaleria"
      class="gallery-main-caption text-muted text-left mb-0 small">
      <p v-if="images.descricaoGaleria" class="mb-1" v-html="images.descricaoGaleria"></p>
      <p v-if="images.fonteGaleria" class="mb-0"><em>Fonte: {{ images.fonteGaleria }}</em></p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  images: {
    type: Object, // Changed from Array to Object
    required: true,
    default: () => ({ images: [] }) // Default now includes an empty images array
  }
});

const galleryClass = computed(() => {
  const count = props.images.images.length; // Access images from the nested object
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
.image-gallery-container {
  margin-bottom: 1rem; /* Add some spacing below the whole gallery block */
}

.gallery-main-caption {
  font-size: 0.95rem;
  font-style: italic;
  color: var(--color-text-secondary, #6c757d);
}

.image-gallery {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem; /* Espaçamento entre as imagens */
  /* margin-bottom: 1rem; Removed as it's now on the container */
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
  .gallery-1-col .gallery-item {
    width: 100%;
  }

  .gallery-2-col .gallery-item {
    width: calc(50% - 0.5rem);
  }

  .gallery-3-col .gallery-item {
    width: calc(50% - 0.5rem);
    /* 2 colunas para 3+ imagens */
  }
}
</style>
