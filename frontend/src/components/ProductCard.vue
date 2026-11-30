<script setup lang="ts">
import type { Product } from '@/types/product'

import { HeartIcon as HeartOutlineIcon } from '@heroicons/vue/24/outline'
import { HeartIcon as HeartSolidIcon, ShoppingCartIcon } from '@heroicons/vue/24/solid'

interface Props {
  product: Product
  isFavorite?: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  addToCart: [productId: number]
  toggleFavorite: [productId: number]
}>()
</script>

<template>
  <article class="card-base group flex flex-col justify-between p-4">
    <div>
      <div
        class="relative mb-4 flex aspect-square items-center justify-center rounded-xl overflow-hidden bg-zinc-200/60 text-sm text-zinc-400 dark:bg-zinc-800"
      >
        <img
          v-if="product.image"
          :src="product.image"
          :alt="product.name"
          class="size-full object-cover transition-transform durduration-300 group-hover:scale-105"
        />
        <span v-else>Prod image</span>

        <button
          type="button"
          @click="emit('toggleFavorite', product.id)"
          :aria-label="isFavorite ? 'Remove from favorites' : 'Add to favorites'"
          class="absolute top-2.5 right-2.5 flex size-8 items-center justify-center rounded-full bg-white/80 text-zinc-600 backdrop-blur-xs transition hover:scale-105 hover:bg-white dark:bg-zinc-950/80 dark:text-zinc-300 dark:hover:bg-zinc-950"
        >
          <HeartSolidIcon v-if="isFavorite" class="text-brand size-4.5" />
          <HeartOutlineIcon v-else class="size-4.5" />
        </button>
      </div>
      <span class="text-brand text-xs font-semibold tracking-wider uppercase">
        {{ product.category }}
      </span>
      <h2 class="mt-1 font-semibold">
        {{ product.name }}
      </h2>
      <p class="mt-1 line-clamp-2 text-sm min-h-10 text-zinc-500 dark:text-zinc-400">
        {{ product.description }}
      </p>
    </div>
    <div
      class="mt-4 flex items-center justify-between border-t border-zinc-200/70 pt-3 dark:border-zinc-800"
    >
      <span class="text-lg font-bold"> ${{ product.price }} </span>
      <button type="button" class="btn-primary px-3.5 py-2 text-xs">
        <ShoppingCartIcon class="size-4 shrink-0" />
        <span>Add to cart</span>
      </button>
    </div>
  </article>
</template>
