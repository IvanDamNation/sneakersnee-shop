import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import type { Product } from '@/types/product'

import { useCatalogStore } from './catalog'

type MutationAction = 'add' | 'remove'

const SYNC_DELAY_MS = 800

interface FavoriteMutation {
  productId: number
  action: MutationAction
}

export const useFaforitesStore = defineStore('favorites', () => {
  const catalogStore = useCatalogStore()

  const favoriteIds = ref<Set<number>>(new Set())
  const favoriteProducts = ref<Product[]>([])
  const isSyncing = ref(false)
  const syncError = ref<string | null>(null)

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

  function rollbackBatch(batch: FavoriteMutation[], removedProductsBackup: Map<number, Product>) {
    for (const { productId, action } of batch) {
      if (pendingMutations.has(productId)) continue

      if (action === 'add') {
        favoriteIds.value.delete(productId)
        favoriteProducts.value = favoriteProducts.value.filter((p) => p.id !== productId)
      } else if (action === 'remove') {
        favoriteIds.value.add(productId)
        const backupProduct = removedProductsBackup.get(productId)
        if (backupProduct && !favoriteProducts.value.some((p) => p.id === productId)) {
          favoriteProducts.value.push(backupProduct)
        }
      }
    }
  }

  const removedProductsCache = new Map<number, Product>()

  async function flushMutations() {
    if (pendingMutations.size === 0) return

    const batch: FavoriteMutation[] = Array.from(pendingMutations.entries()).map(
      ([productId, action]) => ({
        productId,
        action,
      }),
    )
    pendingMutations.clear()

    const batchBackup = new Map(removedProductsCache)
    removedProductsCache.clear()

    isSyncing.value = true
    syncError.value = null
    try {
      // TEMP: Before API implement. Sending batch update of favorites to console instead of API
      // TODO AFTER: Add logic for loading from API
      console.log('Sending to backend:', JSON.stringify({ mutation: batch }))
      await new Promise((resolve) => setTimeout(resolve, 400))

      // Rollback test
      // throw new Error('Simulated 500 Internal Server Error')
    } catch (error) {
      console.error('Sync error:', error)
      syncError.value = 'Cannot save changes in favorites'
      rollbackBatch(batch, batchBackup)
    } finally {
      isSyncing.value = false
    }
  }

  function toggleFavorite(productId: number) {
    if (favoriteIds.value.has(productId)) {
      const existingProduct = favoriteProducts.value.find((p) => p.id === productId)
      if (existingProduct) {
        removedProductsCache.set(productId, existingProduct)
      }

      favoriteIds.value.delete(productId)
      favoriteProducts.value = favoriteProducts.value.filter((p) => p.id !== productId)
      pendingMutations.set(productId, 'remove')
    } else {
      removedProductsCache.delete(productId)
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

  // On init
  async function fetchFavoriteIds() {
    // TODO: Connect GET /api/v1/favorites/ids
    // const res = await fetch('/api/v1/favorites/ids')
    // const data: { ids: number[] } = await res.json()
    // favoriteIds.value = new Set(data.ids)
  }

  // On /favorites
  async function fetchFavoriteProducts() {
    // TODO: Connect GET /api/v1/favorites
    // IMPORTANT: If not sync clics exists (pendingMutations.size > 0),
    // wait flushMutations() first, to get new list from API.
  }

  return {
    favoriteIds,
    favoriteProducts,
    totalCount,
    isSyncing,
    syncError,
    isFavorite,
    toggleFavorite,
    fetchFavoriteIds,
    fetchFavoriteProducts,
  }
})
