<script setup lang="ts">
// The ribbon starts as the "More results" button and loops out to the right.
const ribbon = [
  'M 160 655 L 700 655 C 790 655, 840 560, 885 548 C 930 538, 905 605, 835 662 C 765 718, 772 745, 845 712 C 945 668, 1040 580, 1110 505 L 1500 160',
]
</script>

<template>
  <section id="fast-fair" class="fast-fair section">
    <div class="stage">
      <img
        class="abs fast-fair__bg"
        style="--x: -4.3; --y: 0; --w: 112"
        src="/images/pyro-hologram.webp"
        alt=""
        width="1440"
        height="994"
        loading="lazy"
      >

      <div class="abs fast-fair__frame" style="--x: 4.3; --y: 16.3; --w: 90.9" />

      <RibbonPath :paths="ribbon" :height="784" :width="46" />

      <h2 class="abs display fast-fair__title" style="--x: 12.4; --y: 24.5; --w: 30">
        Fast<br>Fair<span class="amp" aria-label="and">&amp;</span>
      </h2>

      <div class="abs copy fast-fair__copy" style="--x: 12.4; --y: 43.3; --w: 34.9">
        <p>{{ loremLong }}</p>
        <p>{{ loremLong }}</p>
      </div>

      <ArrowLink class="abs fast-fair__more" style="--x: 11.1; --y: 80.6; --w: 27" label="More results" />
    </div>
  </section>
</template>

<style scoped>
.fast-fair { background: #1c0626; }

.fast-fair .stage { aspect-ratio: 1100 / 784; }

.fast-fair__bg {
  height: auto;
  opacity: 0.9;
  z-index: -2;
}

/* purple wash over the photo, darkest at the edges */
.fast-fair .stage::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(90deg, rgb(28 6 38 / 0.7) 0%, rgb(28 6 38 / 0.1) 30%, rgb(28 6 38 / 0.15) 70%, rgb(28 6 38 / 0.6) 100%),
    linear-gradient(180deg, rgb(28 6 38 / 0.5) 0%, transparent 20%, transparent 85%, rgb(28 6 38 / 0.6) 100%);
}

.fast-fair__frame {
  aspect-ratio: 1000 / 569;
  border: max(1px, calc(1.5 * var(--u))) solid rgb(225 220 240 / 0.7);
}

.fast-fair__title {
  position: absolute;
  font-size: calc(76 * var(--u));
  line-height: 0.86;
  letter-spacing: 0.02em;
  color: #e6e6f6;
}

/* big ampersand straddling both lines, overlapping the T and R */
.amp {
  position: absolute;
  left: calc(190 * var(--u));
  top: calc(-14 * var(--u));
  font-size: calc(168 * var(--u));
  line-height: 1;
  letter-spacing: 0;
  color: #8a5ce0;
}

.fast-fair__copy {
  font-size: max(11px, calc(9.5 * var(--u)));
  line-height: 1.42;
  color: #160622;
}

.fast-fair__more {
  justify-content: space-between;
  height: calc(46 * var(--u));
  padding: 0 calc(10 * var(--u)) 0 calc(18 * var(--u));
  border-radius: 999px;
  background: var(--c-ribbon);
  color: var(--c-ink);
  font-size: calc(17 * var(--u));
  z-index: 1;
}

.fast-fair__more :deep(.arrow-link__arrow) { width: 2.3em; height: 1.7em; }

@media (max-width: 899px) {
  .fast-fair__bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.45; }
  .fast-fair__frame { display: none; }
  .fast-fair__title { position: relative; align-self: flex-start; font-size: clamp(3rem, 15vw, 5rem); }
  .amp { font-size: 2.2em; left: 1.15em; top: -0.08em; }
  .fast-fair__copy { color: #e8e2f2; }
  .fast-fair__more { align-self: flex-start; height: 3rem; padding: 0 1rem 0 1.25rem; gap: 1rem; font-size: 1rem; }
}
</style>
