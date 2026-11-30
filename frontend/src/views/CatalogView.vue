<script setup lang="ts">
import ProductCard from '@/components/ProductCard.vue'
import { useCatalogStore } from '@/stores/catalog'
import { useFaforitesStore } from '@/stores/favorites'

const catalogStore = useCatalogStore()
const favoritesStore = useFaforitesStore()
</script>

<template>
  <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
    <ProductCard
      v-for="product in catalogStore.products"
      :key="product.id"
      :product="product"
      :isFavorite="favoritesStore.isFavorite(product.id)"
      @toggle-favorite="favoritesStore.toggleFavorite"
    />
  </div>
</template>
