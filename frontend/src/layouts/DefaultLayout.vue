<script setup lang="ts">
import TheFooter from '@/components/common/TheFooter.vue'
import TheHeader from '@/components/common/TheHeader.vue'
</script>

<template>
  <div class="app-shell">
    <TheHeader />

    <main class="section-px flex-1 py-8">
      <slot />
    </main>

    <TheFooter />
  </div>
</template>
