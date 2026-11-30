<script setup lang="ts">
import {
  AdjustmentsHorizontalIcon,
  ChevronDownIcon,
  ClipboardDocumentListIcon,
  HeartIcon,
  MagnifyingGlassIcon,
  MoonIcon,
  ShoppingBagIcon,
  SunIcon,
} from '@heroicons/vue/24/outline'
import { useTheme } from '@/composables/useTheme'
import { useFaforitesStore } from '@/stores/favorites'

const { isDark, toggleTheme } = useTheme()

const favoritesStore = useFaforitesStore()
</script>

<template>
  <header
    class="sticky top-0 z-20 border-b border-zinc-200 bg-white/85 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/85"
  >
    <div class="section-px flex h-16 items-center justify-between">
      <RouterLink class="font-display text-2xl font-bold tracking-tight uppercase" to="/"
        >Sneaker<span class="text-brand">snee</span>
      </RouterLink>
      <nav class="flex items-center gap-1 sm:gap-2">
        <button
          type="button"
          @click="toggleTheme"
          :title="
            isDark
              ? 'Switch to light mode (Shift + Alt + T)'
              : 'Switch to dark mode (Shift + Alt + T)'
          "
          class="nav-link px-2.5"
        >
          <SunIcon v-if="isDark" class="size-5 text-amber-400" />
          <MoonIcon v-else class="size-5" />
        </button>
        <div class="mx-1 h-5 w-px bg-zinc-200 dark:bg-zinc-800"></div>
        <!-- TODO: <a href="#">User</a> -->
        <a href="#" class="nav-link">
          <ClipboardDocumentListIcon class="size-5" />
          <span class="sr-only sm:not-sr-only">Orders</span>
        </a>
        <RouterLink class="nav-link" to="/favorites">
          <HeartIcon class="size-5" />
          <span class="sr-only sm:not-sr-only">Favorites</span>
          <span
            v-if="favoritesStore.totalCount > 0"
            class="nav-badge bg-zinc-200 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
          >
            {{ favoritesStore.totalCount }}
          </span>
        </RouterLink>
        <a href="#" class="nav-link">
          <ShoppingBagIcon class="size-5" />
          <span class="sr-only sm:not-sr-only">Cart</span>
          <span class="nav-badge bg-brand text-white">2</span>
        </a>
      </nav>
    </div>
    <div
      class="section-px flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 py-3 dark:border-zinc-900"
    >
      <div class="flex items-center gap-2">
        <button type="button" class="btn-secondary">
          <AdjustmentsHorizontalIcon class="size-5 text-zinc-500" />
          <span>Categories</span>
        </button>
        <button type="button" class="btn-secondary">
          <span>Order by</span>
          <ChevronDownIcon class="size-4 text-zinc-500" />
        </button>
      </div>

      <div class="relative w-full sm:w-64 md:w-80">
        <MagnifyingGlassIcon
          class="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-400"
        />
        <input
          type="search"
          placeholder="Search kicks or blades..."
          class="focus:border-brand focus:ring-brand/20 w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pr-3 pl-9 text-sm transition outline-none focus:bg-white focus:ring-2 dark:border-zinc-800 dark:bg-zinc-900 dark:focus:bg-zinc-950"
        />
      </div>
    </div>
  </header>
</template>
