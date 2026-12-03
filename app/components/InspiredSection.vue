<script setup lang="ts">
const people = ['dancer', 'athlete', 'guitarist']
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
          v-for="(seed, i) in people"
          :key="seed"
          :src="placeholder(seed, 320, 440)"
          alt=""
          width="320"
          height="440"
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
  gap: clamp(1rem, 4vw, 3.5rem);
}

.inspired__people img {
  width: clamp(7rem, 18vw, 13rem);
  height: auto;
  aspect-ratio: 320 / 440;
  object-fit: cover;
  border-radius: 1rem;
  box-shadow: 0 24px 48px -16px rgb(26 8 40 / 0.5);
  /* staggered heights like the cut-outs in the design */
  translate: 0 calc(var(--i) * -1.5rem + 1.5rem);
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
