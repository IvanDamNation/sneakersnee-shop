<script setup lang="ts">
import ProductCard from '@/components/ProductCard.vue'
import { useFavoritesStore } from '@/stores/favorites'
import { HeartIcon } from '@heroicons/vue/24/outline'

const favoritesStore = useFavoritesStore()
</script>

<template>
  <div>
    <div class="mb-6 flex items-baseline justify-between">
      <h1 class="font-display text-2xl font-bold tracking-tight uppercase">Favorites</h1>
      <span v-if="favoritesStore.totalCount > 0" class="text-sm text-zinc-500">
        {{ favoritesStore.totalCount }} item(s)
      </span>
    </div>

    <div
      v-if="favoritesStore.favoriteProducts.length > 0"
      class="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
    >
      <ProductCard
        v-for="product in favoritesStore.favoriteProducts"
        :key="product.id"
        :product="product"
        :is-favorite="favoritesStore.isFavorite(product.id)"
        @toggle-favorite="favoritesStore.toggleFavorite"
      />
    </div>

    <div
      v-else
      class="flex flex-col items-center justify-justify-center rounded-2xl border border-dashed border-zinc-200 py-16 text-center dark:border-zinc-800"
    >
      <HeartIcon class="size-10 text-zinc-400" />
      <h2 class="mt-3 font-semibold">No favorites yet</h2>
      <p class="mt-1 max-w-sm text-sm text-zinc-500 dark:text-zinc-400">
        Tap the heart icon in catalog to save goods for later
      </p>
      <RouterLink to="/" class="btn-primary mt-6">Back to catalog</RouterLink>
    </div>
  </div>
</template>
