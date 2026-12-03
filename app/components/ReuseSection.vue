<template>
  <section id="without-limits" class="reuse section">
    <RibbonPath
      :height="1000"
      d="M1480 120 C 1300 60, 1180 260, 1280 380 S 1200 640, 900 560 S 300 500, 120 560 S -40 820, 160 860 S 520 900, 560 1040"
    />

    <div class="container reuse__grid">
      <h2 class="display reuse__title">Re-use<br>without limits</h2>

      <img class="reuse__img reuse__img--a" src="/images/sss-guitar.png" alt="Man playing an acoustic guitar, seen from above" width="532" height="676">

      <div class="reuse__copy">
        <p class="body-copy">{{ loremLong }}</p>
        <p class="body-copy">{{ loremLong }}</p>
        <ArrowLink label="Get informed" />
      </div>

      <img class="reuse__img reuse__img--b" src="/images/anneke-fur.png" alt="Woman in a fur stole, seen from above" width="438" height="616">
    </div>
  </section>
</template>

<style scoped>
.reuse {
  padding: 10rem 0 9rem;
  background: linear-gradient(180deg, var(--c-purple-deep) 0%, #8e6fa8 20%, #d8c7df 45%, #ead8e6 100%);
  color: var(--c-purple-ink);
}

.reuse__grid {
  display: grid;
  grid-template-columns: 1fr 1fr 0.8fr;
  grid-template-areas:
    'title title b'
    'a     copy  b';
  gap: 2rem 3rem;
  align-items: start;
}

.reuse__title {
  grid-area: title;
  font-size: clamp(2.25rem, 5vw, 3.75rem);
}

/* Transparent cut-outs, no frame */
.reuse__img {
  width: 100%;
  height: auto;
  filter: drop-shadow(0 18px 24px rgb(43 13 62 / 0.25));
}

.reuse__img--a { grid-area: a; }
.reuse__img--b { grid-area: b; margin-top: -2rem; }
.reuse__copy { grid-area: copy; }
.reuse__copy :deep(.arrow-link) { margin-top: 0.5rem; }

@media (max-width: 860px) {
  .reuse__grid {
    grid-template-columns: 1fr 1fr;
    grid-template-areas:
      'title title'
      'copy  copy'
      'a     b';
  }
  .reuse__img--b { margin-top: 0; }
}
</style>
