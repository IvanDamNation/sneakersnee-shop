export type FavoriteMutationAction = 'add' | 'remove'

export interface FavoriteMutation {
  productId: number
  action: FavoriteMutationAction
}
