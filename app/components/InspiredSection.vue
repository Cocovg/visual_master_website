<script setup lang="ts">
// The cut-outs, positioned in pixels of the 1100 x 1060 design.
// `from` is where each one starts before it moves in: the dancer from the left,
// the basketball player from below, the guitarist from the right. `delay` staggers them.
// `mobile`: below the desk breakpoint they sit side by side at playful, different heights and tilts.
const people = [
  { src: '/images/inspired-dancer.webp', alt: 'Dancer in a black crop top and baggy trousers, arms spread', width: 403, height: 519, place: 'desk:left-172 desk:top-262 desk:w-300', mobile: 'max-desk:w-[38%] max-desk:mb-[18%] max-desk:-mr-[6%] max-desk:-rotate-6', from: '-translate-x-[70%] translate-y-[15%] -rotate-12', delay: 'delay-0' },
  { src: '/images/vodafone-basketball.webp', alt: 'Basketball player dribbling', width: 411, height: 487, place: 'desk:left-396 desk:top-307 desk:w-284', mobile: 'max-desk:relative max-desk:z-10 max-desk:w-[36%] max-desk:mb-0 max-desk:rotate-3', from: 'translate-y-[60%]', delay: 'delay-150' },
  { src: '/images/steve-guitar.webp', alt: 'Guitarist with a white electric guitar', width: 720, height: 960, place: 'desk:left-576 desk:top-223 desk:w-484', mobile: 'max-desk:w-[46%] max-desk:mb-[20%] max-desk:-ml-[20%] max-desk:rotate-6', from: 'translate-x-[70%] translate-y-[15%] rotate-12', delay: 'delay-300' },
]

// The photos move in once a third of the section is on screen, and again every time you
// come back to it (from above or below), like Re-use. The section still peeks in below the
// hero at the top of the page, so they reset once less than a fifth of it is showing.
const { target: section, reveal } = useReveal({ threshold: 0.33, repeat: true, resetBelow: 0.2 })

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
      :class="[p.place, p.mobile, reveal(p.from, p.delay)]"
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
