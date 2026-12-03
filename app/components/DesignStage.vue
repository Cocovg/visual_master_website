<script setup lang="ts">
// A full-width section whose content is laid out on the design's 1100 x `height` grid
// (see .stage in main.css). On small screens the content stacks into a column instead.
withDefaults(defineProps<{ height: number; as?: string }>(), { as: 'section' })
</script>

<template>
  <component :is="as" class="relative isolate overflow-hidden">
    <div
      class="stage flex flex-col gap-8 px-6 py-16 desk:block desk:aspect-(--ar) desk:p-0"
      :style="{ '--ar': `1100 / ${height}` }"
    >
      <slot />
    </div>
  </component>
</template>
