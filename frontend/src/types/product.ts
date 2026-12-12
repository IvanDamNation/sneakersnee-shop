export type ProductCategory = 'kicks' | 'blades' | 'combo'

export interface Product {
  id: number
  name: string
  category: ProductCategory
  price: number
  description: string
  image?: string
}
