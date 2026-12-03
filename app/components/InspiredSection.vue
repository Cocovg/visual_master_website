<script setup lang="ts">
// Positions are % of the 1100 x 1060 design stage.
const people = [
  { src: '/images/sila-dancer.webp', alt: 'Dancer in platform shoes', width: 503, height: 670, x: 13.4, y: 20.8, w: 31.5 },
  { src: '/images/vodafone-basketball.webp', alt: 'Basketball player dribbling', width: 411, height: 487, x: 36, y: 29, w: 25.8 },
  { src: '/images/steve-guitar.webp', alt: 'Guitarist with a white electric guitar', width: 493, height: 960, x: 59, y: 20.5, w: 30.7 },
]

const ribbon = [
  'M -400 185 L -10 185 C 110 175, 240 185, 270 265 C 300 345, 180 450, 120 560 C 70 660, 130 725, 230 685 C 330 645, 420 470, 500 340 C 560 240, 615 180, 655 260 C 695 340, 725 470, 790 470 C 860 470, 930 330, 990 300 C 1045 275, 1045 335, 1000 425 C 950 530, 860 705, 905 740 C 955 770, 1050 700, 1110 645 L 1500 400',
]
</script>

<template>
  <section id="get-inspired" class="inspired section">
    <div class="stage">
      <RibbonPath :paths="ribbon" :height="1060" :width="30" />

      <img
        v-for="p in people"
        :key="p.src"
        class="abs inspired__person"
        :style="{ '--x': p.x, '--y': p.y, '--w': p.w }"
        :src="p.src"
        :alt="p.alt"
        :width="p.width"
        :height="p.height"
        loading="lazy"
      >

      <h2 class="abs display inspired__title" style="--x: 19.5; --y: 58; --w: 38">
        <span>Get</span>
        <span>Inspired</span>
      </h2>
    </div>
  </section>
</template>

<style scoped>
.inspired {
  background: linear-gradient(180deg, #d4cee2 0%, #c9bfd8 25%, #9a8bab 52%, #5a4569 72%, #2a1235 88%, #1f0628 100%);
}

.inspired .stage { aspect-ratio: 1100 / 1060; }

/* no extra shadow: the cut-outs carry their own soft floor shadow */
.inspired__person { height: auto; }

.inspired__title {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  font-size: calc(83 * var(--u));
  line-height: 0.92;
  letter-spacing: -0.005em;
  color: var(--c-ink);
  -webkit-text-stroke: calc(5 * var(--u)) #f3eef9;
  paint-order: stroke fill;
}

/* "Get" sticks out a little past the right edge of "Inspired" */
.inspired__title span:first-child { margin-right: calc(-30 * var(--u)); }

@media (max-width: 899px) {
  .inspired .stage { flex-direction: row; flex-wrap: wrap; justify-content: center; align-items: flex-end; column-gap: 2%; }
  .inspired__person { width: 32%; }
  .inspired__title { width: 100%; align-items: center; font-size: clamp(2.5rem, 12vw, 4rem); -webkit-text-stroke-width: 3px; }
  .inspired__title span:first-child { margin-right: 0; }
}
</style>
