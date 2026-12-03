<template>
  <section id="think-beyond" class="beyond section">
    <RibbonPath
      :height="900"
      d="M-40 560 C 160 420, 120 760, 320 700 S 540 520, 760 560 S 1000 660, 1080 580 S 1180 860, 1480 820"
    />

    <div class="container beyond__grid">
      <div class="beyond__text">
        <h2 class="display beyond__title">Think beyond</h2>
        <p class="body-copy">{{ loremLong }}</p>
        <p class="body-copy">{{ loremLong }}</p>
      </div>

      <div class="beyond__media">
        <img class="beyond__main" :src="placeholder('greenscreen', 520, 420)" alt="" width="520" height="420">
        <img class="beyond__thumb beyond__thumb--top" :src="placeholder('studio-a', 220, 260)" alt="" width="220" height="260">
        <img class="beyond__thumb beyond__thumb--bottom" :src="placeholder('studio-b', 240, 300)" alt="" width="240" height="300">
        <ArrowLink class="beyond__link" label="Get informed" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.beyond {
  padding: 8rem 0 10rem;
  background: linear-gradient(180deg, #3a1450 0%, var(--c-purple-deep) 100%);
  color: var(--c-white);
}

.beyond__grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 3rem;
  align-items: start;
}

.beyond__title {
  font-size: clamp(2.25rem, 5vw, 3.75rem);
  color: var(--c-lavender);
  margin-bottom: 2rem;
  white-space: nowrap;
}

.beyond__text .body-copy { color: rgb(255 255 255 / 0.72); }

.beyond__media {
  position: relative;
  padding-top: 7rem;
  min-height: 34rem;
}

.beyond__media img {
  object-fit: cover;
  border: 1px solid rgb(185 168 224 / 0.6);
  box-shadow: 0 24px 48px -18px rgb(0 0 0 / 0.6);
}

.beyond__main { width: 68%; aspect-ratio: 520 / 420; height: auto; }

.beyond__thumb { position: absolute; height: auto; }
.beyond__thumb--top { width: 26%; aspect-ratio: 220 / 260; top: 0; right: 4%; }
.beyond__thumb--bottom { width: 28%; aspect-ratio: 240 / 300; top: 15rem; right: 0; }

.beyond__link { margin-top: 1.25rem; color: var(--c-white); }

@media (max-width: 860px) {
  .beyond__grid { grid-template-columns: 1fr; }
  .beyond__title { white-space: normal; }
}
</style>
