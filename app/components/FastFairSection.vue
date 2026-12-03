<template>
  <section id="fast-fair" class="fast-fair section">
    <img class="fast-fair__bg" :src="placeholder('performer-glitch', 1600, 1000)" alt="">

    <RibbonPath
      :height="900"
      d="M-40 760 C 200 820, 420 700, 640 760 S 900 860, 1000 720 S 1080 520, 1200 600 S 1300 820, 1480 700"
    />

    <div class="container">
      <div class="fast-fair__frame">
        <h2 class="display fast-fair__title">
          Fast<span class="amp">&amp;</span><br>Fair
        </h2>
        <div class="fast-fair__copy">
          <p class="body-copy">{{ loremLong }}</p>
          <p class="body-copy">{{ loremLong }}</p>
        </div>
        <ArrowLink label="More results" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.fast-fair {
  padding: 9rem 0;
  background: var(--c-night);
  color: var(--c-white);
}

.fast-fair__bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -2;
  opacity: 0.35;
  filter: hue-rotate(250deg) saturate(1.6) contrast(1.1);
  mix-blend-mode: screen;
}

.fast-fair__frame {
  position: relative;
  border: 1px solid rgb(185 168 224 / 0.6);
  padding: clamp(2rem, 5vw, 3.5rem);
  min-height: 30rem;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 1.5rem;
}

.fast-fair__title {
  font-size: clamp(3rem, 7vw, 5.5rem);
  color: var(--c-lavender);
}

.amp {
  color: #a37be0;
  font-style: italic;
  margin-left: -0.1em;
}

.fast-fair__copy {
  max-width: 36rem;
  color: rgb(255 255 255 / 0.75);
}
</style>
