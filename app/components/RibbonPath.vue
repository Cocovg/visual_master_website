<script setup lang="ts">
// The light-blue ribbon that snakes through the page.
// Paths are drawn in the design's own coordinates (1100 wide x `height` tall),
// so they line up with the stage and scale with it. Desktop only.
//
// The ribbon draws itself in as you scroll, at an even pace: each line starts drawing when
// its top reaches a point 65% of the way down the screen and is complete when its bottom
// does, so the drawing keeps up with where you are without racing ahead on loops.
// Every path uses pathLength="1", so the dash offset is just 1 - progress.
const props = defineProps<{
  paths: string[]
  height: number
}>()

// Every ribbon has the same thickness: 46 design px, the height of the "More results" button.
const RIBBON_WIDTH = 46
// The scroll point that drives the drawing, as a fraction of the screen height.
const TIP = 0.65

const svg = ref<SVGSVGElement | null>(null)
const pathEls = ref<SVGPathElement[]>([])
// fully drawn without JavaScript (SSR) and with reduced motion
const progress = ref<number[]>(props.paths.map(() => 1))
// top and bottom of every path, in design px of this section
let spans: [number, number][] = []
let frame = 0

function measure() {
  spans = pathEls.value.map((el) => {
    const box = el.getBBox()
    return [box.y, box.y + box.height]
  })
}

function update() {
  frame = 0
  const el = svg.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  // the scroll point in design px of this section
  const tip = ((window.innerHeight * TIP - rect.top) / rect.height) * props.height
  progress.value = spans.map(([top, bottom]) => Math.min(1, Math.max(0, (tip - top) / Math.max(1, bottom - top))))
}

function onScroll() {
  if (!frame) frame = requestAnimationFrame(update)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  measure()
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
      v-for="(d, i) in props.paths"
      ref="pathEls"
      :key="d"
      :d="d"
      fill="none"
      class="stroke-ribbon transition-[stroke-dashoffset] duration-300 ease-out"
      :stroke-width="RIBBON_WIDTH"
      stroke-linecap="round"
      stroke-linejoin="round"
      pathLength="1"
      stroke-dasharray="1 2"
      :stroke-dashoffset="1 - progress[i]!"
      :visibility="progress[i]! > 0 ? 'visible' : 'hidden'"
    />
  </svg>
</template>
