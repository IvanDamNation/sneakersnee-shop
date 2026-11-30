import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Product } from '@/types/product'

export const useCatalogStore = defineStore('catalog', () => {
  // TEMP: Before API + DB implement. Mock products list
  // TODO AFTER: clear. Add logic for load list from API
  const products = ref<Product[]>([
    {
      id: 1,
      name: 'Air Balisong 95',
      category: 'kicks',
      price: 189,
      description:
        'Cushioned air sole with a butterfly-style tongue. Deploys in 0.4 seconds with one heel flick.',
    },
    {
      id: 2,
      name: 'Tactical Kitchen Kukri',
      category: 'blades',
      price: 129,
      description:
        'Full-tang 440C steel. Built for slicing sourdough in the woods and unboxing limited drops.',
    },
    {
      id: 3,
      name: 'Midnight Fridge Raid Pack',
      category: 'combo',
      price: 239,
      description:
        'Includes Stealth Slippers V2 and a Titanium Butter Scalpel. Zero footsteps, maximum spread.',
    },
    {
      id: 4,
      name: 'Karambit Lace Cutter',
      category: 'blades',
      price: 95,
      description:
        'Ergonomic retention ring. Slices through double-knotted shoelaces faster than your coffee cools.',
    },
    {
      id: 5,
      name: 'Steel-Toe Loafers',
      category: 'kicks',
      price: 165,
      description:
        'Business casual on top, reinforced tungsten cap underneath. Ready for boardrooms and mosh pits.',
    },
    {
      id: 6,
      name: 'Urban Survivalist Bundle',
      category: 'combo',
      price: 299,
      description:
        'Kevlar-laced high-tops paired with a pocket tanto. Everything you need to survive a Monday.',
    },
  ])

  return {
    products,
  }
})
