<script setup lang="ts">
const ribbon = [
  // from the top right, past the woman, out to the right
  'M 1500 120 L 1110 175 C 990 190, 890 235, 865 320 C 840 420, 935 520, 1000 615 C 1050 690, 1080 750, 1110 790 L 1300 1100',
  // from the left, behind the guitarist, through the arrow and back out right
  'M -400 495 L -10 495 C 110 480, 195 525, 210 620 C 225 760, 250 900, 320 1020 C 360 1085, 395 1060, 412 960 C 440 840, 475 805, 560 805 L 860 805 C 925 805, 925 852, 862 882 C 760 932, 652 980, 652 1050 C 652 1112, 762 1132, 902 1122 C 1002 1112, 1062 1062, 1110 1000 L 1400 700',
  // second loop down the left edge
  'M -400 640 L -10 640 C 60 700, 100 900, 140 1050 C 160 1120, 200 1180, 240 1200',
]
</script>

<template>
  <section id="without-limits" class="reuse section">
    <div class="stage">
      <RibbonPath :paths="ribbon" :height="1183" :width="30" />

      <h2 class="abs display reuse__title" style="--x: 13; --y: 27; --w: 55">Re-use<br>without limits</h2>

      <img
        class="abs reuse__person"
        style="--x: 3; --y: 37.9; --w: 37"
        src="/images/sss-guitar.webp"
        alt="Man playing an acoustic guitar, seen from above"
        width="532"
        height="676"
        loading="lazy"
      >

      <div class="abs copy reuse__copy" style="--x: 43.2; --y: 38; --w: 18.6">
        <p>{{ loremLong }}</p>
        <p>{{ loremLong }}</p>
      </div>

      <ArrowLink class="abs reuse__more" style="--x: 43.2; --y: 62.6; --w: 18.4" label="Get informed" />

      <img
        class="abs reuse__person"
        style="--x: 64.7; --y: 25.9; --w: 30.3"
        src="/images/anneke-fur.webp"
        alt="Woman in a fur stole, seen from above"
        width="438"
        height="616"
        loading="lazy"
      >
    </div>
  </section>
</template>

<style scoped>
.reuse {
  background: linear-gradient(180deg, #22062e 0%, #3c1a48 8%, #7a5a82 20%, #b79cb5 28%, #d8c5d8 36%, #ddc8da 100%);
}

.reuse .stage { aspect-ratio: 1100 / 1183; }

.reuse__title {
  font-size: calc(60 * var(--u));
  line-height: 0.86;
  color: var(--c-ink);
}

.reuse__person { height: auto; }

.reuse__copy {
  font-size: max(9px, calc(8.4 * var(--u)));
  line-height: 1.3;
  color: #2b1838;
}

/* label on top, arrow underneath sitting on the ribbon */
.reuse__more {
  flex-direction: column;
  align-items: flex-end;
  gap: calc(14 * var(--u));
  color: var(--c-ink);
  font-size: calc(21 * var(--u));
  white-space: nowrap;
}

.reuse__more :deep(.arrow-link__label) { align-self: flex-start; }
.reuse__more :deep(.arrow-link__arrow) { width: 1.9em; height: 1.6em; }

@media (max-width: 899px) {
  .reuse { background: linear-gradient(180deg, #22062e 0, #7a5a82 3rem, #d8c5d8 7rem, #ddc8da 100%); }
  .reuse .stage { padding-top: 8rem; }
  .reuse__title { font-size: clamp(2.25rem, 10vw, 3.5rem); }
  .reuse__copy { font-size: 0.875rem; }
  .reuse__more { flex-direction: row; align-items: center; gap: 1rem; font-size: 1.1rem; align-self: flex-start; }
  .reuse__person { width: 80%; align-self: center; }
}
</style>
