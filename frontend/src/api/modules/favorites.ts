import type { Product } from '@/types/product'
import type { FavoriteMutation } from '@/types/favorites'

// TODO: base API client in src/api/client.ts and import here
// import { apiClient } from '@/api/client'

interface FavoriteIdsResponse {
  ids: number[]
}

interface FavoriteProductsResponse {
  items: Product[]
}

export const favoritesApi = {
  async getIds(): Promise<number[]> {
    // TODO: return (await apiClient.get<FavoriteIdsResponse>('/favorites/ids')).ids
    return []
  },

  async getProducts(): Promise<FavoriteProductsResponse['items']> {
    // TODO: return (await apiClient.get<FavoriteProductsResponse>('/favorites')).items
    return []
  },

  async syncBatch(mutations: FavoriteMutation[]): Promise<void> {
    // TEMP: Before API implement. Sending batch update of favorites to console instead of API
    // TODO AFTER: Add logic for loading from API
    console.log('Sending to backend:', JSON.stringify({ mutations }))
    await new Promise((resolve) => setTimeout(resolve, 400))

    // Rollback test
    // throw new Error('Simulated 500 Internal Server Error')
  },
}
