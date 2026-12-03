<script setup lang="ts">
// The light-blue ribbon that snakes through the page.
// Paths are drawn in the design's own coordinates (1100 wide x `height` tall),
// so they line up with the stage and scale with it. Desktop only.
defineProps<{
  paths: string[]
  height: number
  width?: number
}>()
</script>

<template>
  <svg
    class="pointer-events-none absolute inset-0 hidden size-full overflow-visible desk:block"
    :viewBox="`0 0 1100 ${height}`"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      v-for="d in paths"
      :key="d"
      :d="d"
      fill="none"
      class="stroke-ribbon"
      :stroke-width="width ?? 30"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>
