<script setup lang="ts">
// The light-blue ribbon that snakes through the page.
// Paths are drawn in the design's own coordinates (1100 wide x `height` tall),
// so they line up with the stage and scale with it. Desktop only.
//
// The ribbon draws itself in as you scroll through its section: it starts when the
// section's top reaches the middle of the screen and is complete when the section's
// bottom does, so the drawing keeps pace with the middle of the screen.
// Every path uses pathLength="1", so the dash offset is just 1 - progress.
const props = defineProps<{
  paths: string[]
  height: number
}>()

// Every ribbon has the same thickness: 46 design px, the height of the "More results" button.
const RIBBON_WIDTH = 46

const svg = ref<SVGSVGElement | null>(null)
const progress = ref(1) // fully drawn without JavaScript (SSR) and with reduced motion
let frame = 0

function update() {
  frame = 0
  const el = svg.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const vh = window.innerHeight
  const p = (vh * 0.5 - rect.top) / rect.height
  progress.value = Math.min(1, Math.max(0, p))
}

function onScroll() {
  if (!frame) frame = requestAnimationFrame(update)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (frame) cancelAnimationFrame(frame)
})
</script>

<template>
  <svg
    ref="svg"
    class="pointer-events-none absolute inset-0 hidden size-full overflow-visible desk:block"
    :viewBox="`0 0 1100 ${props.height}`"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      v-for="d in props.paths"
      :key="d"
      :d="d"
      fill="none"
      class="stroke-ribbon"
      :stroke-width="RIBBON_WIDTH"
      stroke-linecap="round"
      stroke-linejoin="round"
      pathLength="1"
      stroke-dasharray="1 2"
      :stroke-dashoffset="1 - progress"
      :visibility="progress > 0 ? 'visible' : 'hidden'"
    />
  </svg>
</template>
