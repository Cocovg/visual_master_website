<script setup lang="ts">
// A full-width section whose content is laid out on the design's 1100 x `height` grid
// (see .stage in main.css). On small screens the content stacks into a column instead.
// `bleed`: let things (the ribbon) run past the top and bottom edge and paint over the
// neighbouring sections, while still clipping at the sides of the screen.
withDefaults(defineProps<{ height: number; as?: string; bleed?: boolean }>(), { as: 'section', bleed: false })
</script>

<template>
  <component :is="as" class="relative isolate" :class="bleed ? 'z-10 overflow-x-clip' : 'overflow-hidden'">
    <div
      class="stage flex flex-col gap-8 px-6 py-16 desk:block desk:aspect-(--ar) desk:p-0"
      :style="{ '--ar': `1100 / ${height}` }"
    >
      <slot />
    </div>
  </component>
</template>
