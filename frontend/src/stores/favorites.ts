import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import type { Product } from '@/types/product'

import { useCatalogStore } from './catalog'

type MutationAction = 'add' | 'remove'

const SYNC_DELAY_MS = 800

export const useFaforitesStore = defineStore('favorites', () => {
  const catalogStore = useCatalogStore()

  const favoriteIds = ref<Set<number>>(new Set())
  const favoriteProducts = ref<Product[]>([])
  const isSyncing = ref(false)

  const pendingMutations = new Map<number, MutationAction>()
  let syncTimer: ReturnType<typeof setTimeout> | null = null

  const totalCount = computed(() => favoriteIds.value.size)

  function isFavorite(productId: number): boolean {
    return favoriteIds.value.has(productId)
  }

  function scheduleSync() {
    if (syncTimer) {
      clearTimeout(syncTimer)
    }

    syncTimer = setTimeout(() => {
      flushMutations()
    }, SYNC_DELAY_MS)
  }

  async function flushMutations() {
    if (pendingMutations.size === 0) return

    const batch = Array.from(pendingMutations.entries()).map(([productId, action]) => ({
      productId,
      action,
    }))
    pendingMutations.clear()

    isSyncing.value = true
    try {
      // TEMP: Before API implement. Sending batch update of favorites to console instead of API
      // TODO AFTER: Add logic for loading from API
      console.log('Sending to backend:', JSON.stringify(batch))
      await new Promise((resolve) => setTimeout(resolve, 400))
    } catch (error) {
      console.error('Sync error:', error)
    } finally {
      isSyncing.value = false
    }
  }

  function toggleFavorite(productId: number) {
    if (favoriteIds.value.has(productId)) {
      favoriteIds.value.delete(productId)
      favoriteProducts.value = favoriteProducts.value.filter((p) => p.id !== productId)
      pendingMutations.set(productId, 'remove')
    } else {
      favoriteIds.value.add(productId)

      // TEMP: Before API implement. Taking from catalog with mocks
      // TODO AFTER: Add logic for loading from API
      const product = catalogStore.products.find((p) => p.id === productId)
      if (product && !favoriteProducts.value.some((p) => p.id === productId)) {
        favoriteProducts.value.push(product)
      }

      pendingMutations.set(productId, 'add')
    }

    scheduleSync()
  }

  return { favoriteIds, favoriteProducts, totalCount, isSyncing, isFavorite, toggleFavorite }
})
