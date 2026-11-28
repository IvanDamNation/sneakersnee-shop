<script setup lang="ts">
import ProductCard from '@/components/ProductCard.vue'
import { useCatalogStore } from '@/stores/catalog'

const catalogStore = useCatalogStore()
</script>

<template>
  <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
    <ProductCard v-for="product in catalogStore.products" :key="product.id" :product="product" />
  </div>
</template>
