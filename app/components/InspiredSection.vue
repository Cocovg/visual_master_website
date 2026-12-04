<script setup lang="ts">
import { useScrollProgress } from '~/composables/useScrollProgress'

// The cut-outs, positioned in pixels of the 1100 x 1060 design.
// `from` is where each one starts (x and y in % of its own size, tilt in degrees):
// the dancer from the left, the basketball player from below, the guitarist from the right.
// `lag` makes them arrive one after another.
const people = [
  { src: '/images/sila-dancer.webp', alt: 'Dancer in platform shoes', width: 503, height: 670, place: 'desk:left-147 desk:top-221 desk:w-347', from: { x: -70, y: 15, r: -12 }, lag: 0 },
  { src: '/images/vodafone-basketball.webp', alt: 'Basketball player dribbling', width: 411, height: 487, place: 'desk:left-396 desk:top-307 desk:w-284', from: { x: 0, y: 60, r: 0 }, lag: 0.12 },
  { src: '/images/steve-guitar.webp', alt: 'Guitarist with a white electric guitar', width: 493, height: 960, place: 'desk:left-649 desk:top-217 desk:w-338', from: { x: 70, y: 15, r: 12 }, lag: 0.24 },
]

// The photos follow the scroll: they start moving once the section's top is past the middle
// of the screen (so they are still out of frame on first load) and are in place when it has
// scrolled 15% above the top. Scrolling back up plays it in reverse.
const { target: section, progress } = useScrollProgress(0.55, -0.15)

function placeStyle(from: { x: number, y: number, r: number }, lag: number) {
  const t = Math.min(1, Math.max(0, (progress.value - lag) / (1 - 0.24)))
  const k = 1 - (1 - t) ** 3 // ease out: quick at first, settling gently
  const left = 1 - k
  if (left === 0) return {}
  return {
    translate: `${from.x * left}% ${from.y * left}%`,
    rotate: `${from.r * left}deg`,
    opacity: Math.min(1, k * 1.6),
  }
}

const ribbon = [
  'M -400 194 L -10 194 C 110 184, 240 194, 270 265 C 300 345, 180 450, 120 560 C 70 660, 130 725, 230 685 C 330 645, 420 470, 500 340 C 560 240, 615 180, 655 260 C 695 340, 725 470, 790 470 C 860 470, 930 330, 990 300 C 1045 275, 1045 335, 1000 425 C 950 530, 860 705, 905 740 C 955 770, 1050 700, 1110 645 L 1500 400',
]
</script>

<template>
  <DesignStage
    id="get-inspired"
    ref="section"
    :height="1060"
    class="bg-[linear-gradient(180deg,#cbcadf_0%,#c4bfd6_25%,#887a97_51%,#5e4769_68%,#402648_82%,#1f0325_97%)] [&>.stage]:flex-row [&>.stage]:flex-wrap [&>.stage]:items-end [&>.stage]:justify-center [&>.stage]:gap-x-[2%]"
  >
    <RibbonPath :paths="ribbon" :height="1060" />

    <img
      v-for="p in people"
      :key="p.src"
      class="w-[32%] desk:absolute"
      :class="p.place"
      :style="placeStyle(p.from, p.lag)"
      :src="p.src"
      :alt="p.alt"
      :width="p.width"
      :height="p.height"
      loading="lazy"
    >

    <!-- dark purple letters with a light outline; "Get" sticks out past "Inspired" -->
    <h2
      class="flex w-full flex-col items-center font-display text-[clamp(2.5rem,12vw,4rem)] leading-[0.92] font-black text-ink uppercase [paint-order:stroke_fill] [-webkit-text-stroke:3px_#e5d5f0] desk:absolute desk:top-615 desk:left-215 desk:w-auto desk:items-end desk:fs-83 desk:[-webkit-text-stroke-width:calc(var(--spacing)*5)]"
    >
      <span class="desk:-mr-30">Get</span>
      <span>Inspired</span>
    </h2>
  </DesignStage>
</template>
