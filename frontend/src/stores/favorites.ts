import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import type { Product } from '@/types/product'

import { useCatalogStore } from './catalog'

export const useFaforitesStore = defineStore('favorites', () => {
  const catalogStore = useCatalogStore()

  const favoriteIds = ref<Set<number>>(new Set())
  const favoriteProducts = ref<Product[]>([])
  const totalCount = computed(() => favoriteIds.value.size)

  function isFavorite(productId: number): boolean {
    return favoriteIds.value.has(productId)
  }

  function toggleFavorite(productId: number) {
    if (favoriteIds.value.has(productId)) {
      favoriteIds.value.delete(productId)
      favoriteProducts.value = favoriteProducts.value.filter((p) => p.id !== productId)
    } else {
      favoriteIds.value.add(productId)

      // TEMP: Before API implement. Taking from catalog with mocks
      // TODO AFTER: Add logic for loading from API
      const product = catalogStore.products.find((p) => p.id === productId)
      if (product) {
        favoriteProducts.value.push(product)
      }
    }
  }

  return { favoriteIds, favoriteProducts, totalCount, isFavorite, toggleFavorite }
})
