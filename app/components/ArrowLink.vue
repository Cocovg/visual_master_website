<script setup lang="ts">
import { useScrollProgress } from '~/composables/useScrollProgress'

// Uppercase link with an arrow. Size the arrow from the parent with [&_svg]:… classes.
//
// `slide` (design px, desktop only): the arrow starts that far to the left and moves to its
// own place as you scroll, from just below the screen until the link is 40% from the top.
// A short transition on top of the scroll position smooths out the steps between scroll events.
const props = withDefaults(defineProps<{ to?: string, label: string, slide?: number }>(), { to: '#', slide: 0 })

const { target: link, progress } = useScrollProgress(1.1, 0.4)

const arrowStyle = computed(() => {
  if (!props.slide) return {}
  const t = progress.value
  const k = t * t * (3 - 2 * t) // ease in and out, so it glides off and settles gently
  return { '--arrow-offset': `calc(var(--spacing) * ${(-props.slide * (1 - k)).toFixed(2)})` }
})
</script>

<template>
  <NuxtLink ref="link" :to="to" class="group inline-flex items-center font-display font-extrabold uppercase no-underline">
    <span>{{ label }}</span>
    <svg
      class="h-[1.2em] w-[1.6em] flex-none transition-[transform,translate] [transition-duration:500ms,200ms] ease-out group-hover:translate-x-[5px] group-focus-visible:translate-x-[5px] desk:[transform:translateX(var(--arrow-offset,0px))]"
      :style="arrowStyle"
      viewBox="0 0 40 30"
      aria-hidden="true"
    >
      <path d="M3 15h31M22 4l12 11-12 11" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </NuxtLink>
</template>
