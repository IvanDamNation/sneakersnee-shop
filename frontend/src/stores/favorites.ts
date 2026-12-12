import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import type { Product } from '@/types/product'
import type { FavoriteMutation, FavoriteMutationAction } from '@/types/favorites'

import { useCatalogStore } from './catalog'
import { favoritesApi } from '@/api/modules/favorites'

const SYNC_DELAY_MS = 800

interface PendingMutationEntry {
  action: FavoriteMutationAction
  wasFavorite: boolean
}

interface RollbackItem extends FavoriteMutation {
  wasFavorite: boolean
}

export const useFavoritesStore = defineStore('favorites', () => {
  const catalogStore = useCatalogStore()

  const favoriteIds = ref<Set<number>>(new Set())
  const favoriteProducts = ref<Product[]>([])
  const isSyncing = ref(false)
  const syncError = ref<string | null>(null)

  const pendingMutations = new Map<number, PendingMutationEntry>()
  const inFlightBaselines = new Map<number, boolean>()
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

  function rollbackBatch(batch: RollbackItem[], removedProductsBackup: Map<number, Product>) {
    for (const { productId, wasFavorite } of batch) {
      const pending = pendingMutations.get(productId)
      if (pending) {
        pending.wasFavorite = wasFavorite
        continue
      }

      if (!wasFavorite) {
        favoriteIds.value.delete(productId)
        favoriteProducts.value = favoriteProducts.value.filter((p) => p.id !== productId)
      } else {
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

    const batchWithBaseline: RollbackItem[] = Array.from(pendingMutations.entries()).map(
      ([productId, { action, wasFavorite }]) => {
        if (!inFlightBaselines.has(productId)) {
          inFlightBaselines.set(productId, wasFavorite)
        }
        return {
          productId,
          action,
          wasFavorite: inFlightBaselines.get(productId)!,
        }
      },
    )
    pendingMutations.clear()

    const batchBackup = new Map(removedProductsCache)
    removedProductsCache.clear()

    const apiBatch: FavoriteMutation[] = batchWithBaseline.map(({ productId, action }) => ({
      productId,
      action,
    }))

    isSyncing.value = true
    syncError.value = null
    try {
      await favoritesApi.syncBatch(apiBatch)
      for (const { productId } of batchWithBaseline) {
        inFlightBaselines.delete(productId)
      }
    } catch (error) {
      console.error('Sync error:', error)
      syncError.value = 'Cannot save changes in favorites'
      for (const { productId } of batchWithBaseline) {
        inFlightBaselines.delete(productId)
      }
      rollbackBatch(batchWithBaseline, batchBackup)
    } finally {
      isSyncing.value = false
    }
  }

  function toggleFavorite(productId: number) {
    const currentlyFavorite = favoriteIds.value.has(productId)
    const existingPending = pendingMutations.get(productId)
    const wasFavorite = existingPending
      ? existingPending.wasFavorite
      : inFlightBaselines.has(productId)
        ? inFlightBaselines.get(productId)!
        : currentlyFavorite

    if (currentlyFavorite) {
      const existingProduct = favoriteProducts.value.find((p) => p.id === productId)
      if (existingProduct && !removedProductsCache.has(productId)) {
        removedProductsCache.set(productId, existingProduct)
      }

      favoriteIds.value.delete(productId)
      favoriteProducts.value = favoriteProducts.value.filter((p) => p.id !== productId)
      pendingMutations.set(productId, { action: 'remove', wasFavorite })
    } else {
      removedProductsCache.delete(productId)
      favoriteIds.value.add(productId)

      // TEMP: Before API implement. Taking from catalog with mocks
      // TODO AFTER: Add logic for loading from API
      const product = catalogStore.products.find((p) => p.id === productId)
      if (product && !favoriteProducts.value.some((p) => p.id === productId)) {
        favoriteProducts.value.push(product)
      }

      pendingMutations.set(productId, { action: 'add', wasFavorite })
    }

    scheduleSync()
  }

  // On init
  async function fetchFavoriteIds() {
    const ids = await favoritesApi.getIds()
    const merged = new Set(ids)
    pendingMutations.forEach(({ action }, id) => {
      if (action === 'add') merged.add(id)
      if (action === 'remove') merged.delete(id)
    })
    favoriteIds.value = merged
  }

  // On /favorites
  async function fetchFavoriteProducts() {
    // IMPORTANT: Do not uncomment before backend implementation. Conflict with mock storage
    // if (pendingMutations.size > 0) {
    //   if (syncTimer) {
    //     clearTimeout(syncTimer)
    //     syncTimer = null
    //   }
    //   await flushMutations()
    // }
    // favoriteProducts.value = await favoritesApi.getProducts()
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
