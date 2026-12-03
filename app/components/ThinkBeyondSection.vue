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
        <img class="beyond__main" src="/images/fill-greenscreen.png" alt="Green-screen shoot with a performer in a green suit" width="311" height="311">
        <img class="beyond__thumb beyond__thumb--top" src="/images/fontys-bow.png" alt="Model with a giant pink bow on a green-screen set" width="166" height="180">
        <img class="beyond__thumb beyond__thumb--bottom" src="/images/rubber-greenscreen.jpg" alt="Stylists preparing a model in a colourful outfit" width="800" height="1067">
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

.beyond__main { width: 58%; aspect-ratio: 1; height: auto; }

.beyond__thumb { position: absolute; height: auto; }
.beyond__thumb--top { width: 24%; aspect-ratio: 166 / 180; top: 0; right: 4%; }
.beyond__thumb--bottom { width: 28%; aspect-ratio: 3 / 4; top: 16rem; right: 0; }

.beyond__link { margin-top: 1.25rem; color: var(--c-white); }

@media (max-width: 860px) {
  .beyond__grid { grid-template-columns: 1fr; }
  .beyond__title { white-space: normal; }
}
</style>
