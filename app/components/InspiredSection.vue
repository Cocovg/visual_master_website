<script setup lang="ts">
const people = [
  { src: '/images/sila-dancer.png', alt: 'Dancer in platform shoes', width: 503, height: 670 },
  { src: '/images/vodafone-basketball.png', alt: 'Basketball player dribbling', width: 411, height: 487 },
  { src: '/images/steve-guitar.png', alt: 'Guitarist with a white electric guitar', width: 493, height: 960 },
]
</script>

<template>
  <section id="get-inspired" class="inspired section">
    <RibbonPath
      :height="900"
      d="M-40 260 C 120 120, 260 120, 300 300 S 160 640, 380 560 S 520 140, 660 180 S 700 560, 860 520 S 1000 120, 1180 160 S 1300 520, 1480 380"
    />

    <div class="container inspired__inner">
      <div class="inspired__people">
        <img
          v-for="(p, i) in people"
          :key="p.src"
          :src="p.src"
          :alt="p.alt"
          :width="p.width"
          :height="p.height"
          :style="{ '--i': i }"
        >
      </div>

      <h2 class="display inspired__title">
        <span>Get</span>
        <span>Inspired</span>
      </h2>
    </div>
  </section>
</template>

<style scoped>
.inspired {
  padding: 8rem 0 10rem;
  background: linear-gradient(180deg, #e6dcea 0%, #b9a9cc 35%, #5a3a78 70%, var(--c-purple-deep) 100%);
}

.inspired__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.inspired__people {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: clamp(0.5rem, 3vw, 3rem);
}

/* Transparent cut-outs: same height, rising left to right like the design */
.inspired__people img {
  height: clamp(10rem, 28vw, 24rem);
  width: auto;
  filter: drop-shadow(0 20px 24px rgb(26 8 40 / 0.35));
  translate: 0 calc(var(--i) * -2rem + 2rem);
}

.inspired__title {
  align-self: flex-end;
  margin-top: -1.5rem;
  margin-right: 12%;
  text-align: right;
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  display: flex;
  flex-direction: column;
}

.inspired__title span:first-child { color: var(--c-white); }
.inspired__title span:last-child {
  color: var(--c-lavender);
  text-shadow: 3px 3px 0 var(--c-purple-ink);
}

@media (max-width: 760px) {
  .inspired__title { align-self: center; margin-right: 0; margin-top: 2rem; text-align: center; }
}
</style>
