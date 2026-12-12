import type { Product } from '@/types/product'
import type { FavoriteMutation } from '@/types/favorites'
import { apiClient } from '../client'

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
    // TEMP: Before API implementation
    // TODO AFTER: Uncomment
    // const { data } = await apiClient.get<FavoriteIdsResponse>('/favorites/ids')
    // return data.ids
    return []
  },

  async getProducts(): Promise<FavoriteProductsResponse['items']> {
    // TEMP: Before API implementation
    // TODO AFTER: Uncomment
    // const { data } = await apiClient.get<FavoriteProductsResponse>('/favorites')
    // return data.items
    return []
  },

  async syncBatch(mutations: FavoriteMutation[]): Promise<void> {
    // TEMP: Before API implement. Sending batch update of favorites to console instead of API
    // TODO AFTER: Uncomment, delete testing console send
    // await apiClient.patch('/favorites/batch', { mutations })

    console.log('Sending to backend:', JSON.stringify({ mutations }))
    await new Promise((resolve) => setTimeout(resolve, 400))

    // Rollback test
    // throw new Error('Simulated 500 Internal Server Error')
  },
}
