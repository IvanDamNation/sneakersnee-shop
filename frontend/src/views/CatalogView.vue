<script setup lang="ts">
import ProductCard from '@/components/ProductCard.vue'
</script>

<template>
  <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
    <ProductCard v-for="n in 8" :key="n" />
  </div>
</template>
