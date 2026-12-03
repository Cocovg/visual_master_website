<script setup lang="ts">
// Each photo has a thin frame offset down-left; positions are % of the 1100 x 953 stage.
const photos = [
  { src: '/images/fill-greenscreen.webp', alt: 'Green-screen shoot with a performer in a green suit', width: 311, height: 311, x: 41.8, y: 25.5, w: 21.5, ratio: '1 / 1' },
  { src: '/images/fontys-bow.webp', alt: 'Model with a giant pink bow on a green-screen set', width: 166, height: 180, x: 73.2, y: 15.7, w: 11.2, ratio: '123 / 132' },
  { src: '/images/rubber-greenscreen.webp', alt: 'Stylists preparing a model in a colourful outfit', width: 420, height: 642, x: 74.1, y: 41.4, w: 12.9, ratio: '142 / 217' },
]

const ribbon = [
  'M 470 568 L 720 568 C 795 568, 805 625, 772 685 C 722 785, 562 842, 422 822 C 282 802, 150 682, -10 588 L -400 400',
]
</script>

<template>
  <section id="think-beyond" class="beyond section">
    <div class="stage">
      <RibbonPath :paths="ribbon" :height="953" :width="46" />

      <h2 class="abs display beyond__title" style="--x: 13; --y: 15; --w: 56">Think beyond</h2>

      <div class="abs copy beyond__copy" style="--x: 13.5; --y: 25.2; --w: 20">
        <p>{{ loremLong }}</p>
        <p>{{ loremLong }}</p>
      </div>

      <figure
        v-for="p in photos"
        :key="p.src"
        class="abs beyond__photo"
        :style="{ '--x': p.x, '--y': p.y, '--w': p.w, aspectRatio: p.ratio }"
      >
        <img :src="p.src" :alt="p.alt" :width="p.width" :height="p.height" loading="lazy">
      </figure>

      <ArrowLink class="abs beyond__more" style="--x: 40.6; --y: 53; --w: 25" label="Get informed" />
    </div>
  </section>
</template>

<style scoped>
.beyond { background: var(--c-night); }

.beyond .stage { aspect-ratio: 1100 / 953; }

.beyond__title {
  font-size: calc(78 * var(--u));
  line-height: 0.9;
  letter-spacing: 0;
  color: var(--c-title-blue);
  white-space: nowrap;
}

.beyond__copy {
  font-size: max(11px, calc(7.6 * var(--u)));
  line-height: 1.4;
  color: #5c4a6a;
}

.beyond__photo { margin: 0; }

.beyond__photo img {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* offset outline frame behind each photo */
.beyond__photo::before {
  content: '';
  position: absolute;
  inset: 0;
  translate: calc(-11 * var(--u)) calc(14 * var(--u));
  border: max(1px, calc(1.5 * var(--u))) solid #6d5a86;
}

/* label above the ribbon; the arrow sits on the ribbon below it */
.beyond__more {
  flex-direction: column;
  align-items: flex-end;
  gap: calc(14 * var(--u));
  width: calc(270 * var(--u)) !important;
  font-size: calc(25 * var(--u));
  color: var(--c-title-blue);
}

.beyond__more :deep(.arrow-link__label) { align-self: flex-start; }
.beyond__more :deep(.arrow-link__arrow) { color: #1f0628; width: 1.6em; height: 1.3em; }

@media (max-width: 899px) {
  .beyond__title { font-size: clamp(2.25rem, 11vw, 3.5rem); white-space: normal; }
  .beyond__copy { font-size: 0.875rem; color: #a493b4; }
  .beyond__photo { width: 70%; }
  .beyond__photo:nth-of-type(2) { align-self: flex-end; width: 45%; }
  .beyond__photo:nth-of-type(3) { width: 50%; }
  .beyond__photo::before { translate: -8px 10px; }
  .beyond__more { flex-direction: row; align-items: center; gap: 1rem; width: auto !important; font-size: 1.1rem; }
  .beyond__more :deep(.arrow-link__arrow) { color: var(--c-ribbon); }
}
</style>
