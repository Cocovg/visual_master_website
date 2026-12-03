<script setup lang="ts">
// The light-blue ribbon that snakes through the page.
// `d` is drawn in a 1440 x `height` coordinate space and stretched to the section;
// the stroke keeps its width because of non-scaling-stroke.
defineProps<{
  d: string
  height?: number
  width?: number
}>()
</script>

<template>
  <svg
    class="ribbon"
    :viewBox="`0 0 1440 ${height ?? 900}`"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      :d="d"
      fill="none"
      stroke="var(--c-ribbon)"
      :stroke-width="width ?? 30"
      stroke-linecap="round"
      stroke-linejoin="round"
      vector-effect="non-scaling-stroke"
    />
  </svg>
</template>

<style scoped>
.ribbon {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none;
}
</style>
