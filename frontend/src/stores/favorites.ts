import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import type { Product } from '@/types/product'
import type { FavoriteMutation, FavoriteMutationAction } from '@/types/favorites'

import { useCatalogStore } from './catalog'
import { favoritesApi } from '@/api/modules/favorites'

const SYNC_DELAY_MS = 800

export const useFavoritesStore = defineStore('favorites', () => {
  const catalogStore = useCatalogStore()

  const favoriteIds = ref<Set<number>>(new Set())
  const favoriteProducts = ref<Product[]>([])
  const isSyncing = ref(false)
  const syncError = ref<string | null>(null)

  const pendingMutations = new Map<number, FavoriteMutationAction>()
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
      await favoritesApi.syncBatch(batch)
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
    const ids = await favoritesApi.getIds()
    const merged = new Set(ids)
    pendingMutations.forEach((action, id) => {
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
