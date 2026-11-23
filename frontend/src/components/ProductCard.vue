<script setup lang="ts">
import { ShoppingCartIcon } from '@heroicons/vue/24/solid'
</script>

<template>
  <article class="card-base group flex flex-col justify-between p-4">
    <div>
      <div
        class="mb-4 flex aspect-square items-center justify-center rounded-xl bg-zinc-200/60 text-sm text-zinc-400 dark:bg-zinc-800"
      >
        Prod image
      </div>
      <span class="text-brand text-xs font-semibold tracking-wider uppercase">Category</span>
      <h2 class="mt-1 font-semibold">Prod name</h2>
      <p class="mt-1 line-clamp-2 text-sm text-zinc-500 dark:text-zinc-400">
        Description. Ideal for something. This is better than everything else. Lorem ipsum dolor sit
        amet consectetur, adipisicing elit. Illum, itaque.
      </p>
    </div>
    <div
      class="mt-4 flex items-center justify-between border-t border-zinc-200/70 pt-3 dark:border-zinc-800"
    >
      <span class="text-lg font-bold">$159</span>
      <button type="button" class="btn-primary px-3.5 py-2 text-xs">
        <ShoppingCartIcon class="size-4 shrink-0" />
        <span>Add to cart</span>
      </button>
    </div>
  </article>
</template>
