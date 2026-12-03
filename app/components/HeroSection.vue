<script setup lang="ts">
const nav = [
  { label: 'Fast & Fair', href: '#fast-fair' },
  { label: 'Without Limits', href: '#without-limits' },
  { label: 'Think Beyond', href: '#think-beyond' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]
</script>

<template>
  <section class="hero section">
    <nav class="hero__nav" aria-label="Main">
      <a v-for="item in nav" :key="item.href" :href="item.href">{{ item.label }}</a>
    </nav>

    <div class="container hero__grid">
      <div class="hero__copy">
        <h1 class="display hero__title">Visual<br>Master</h1>
        <p class="body-copy">{{ loremLong }}</p>
        <img class="hero__logo" src="/images/4dr-logo.svg" alt="4DR studios" width="180" height="62">
      </div>

      <div class="hero__media">
        <img :src="placeholder('hero', 640, 760)" alt="" width="640" height="760">
      </div>
    </div>

    <a href="#get-inspired" class="hero__scroll" aria-label="Scroll down">
      <svg viewBox="0 0 32 16" aria-hidden="true"><path d="M2 2l14 12L30 2" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /></svg>
    </a>

    <a href="#contact" class="hero__chat">Let's chat</a>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 6rem 0 7rem;
  background: linear-gradient(160deg, #7d6aa8 0%, #9b8bc0 45%, #c9bcdc 100%);
  color: var(--c-white);
}

.hero__nav {
  position: absolute;
  top: 2rem;
  right: var(--gutter);
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.35rem;
  z-index: 2;
}

.hero__nav a {
  font-family: var(--font-display);
  font-weight: 700;
  font-stretch: 115%;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  text-decoration: none;
}

.hero__nav a:hover { color: var(--c-ribbon); }

.hero__grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  align-items: center;
  gap: 2rem;
}

.hero__title {
  font-size: clamp(3.5rem, 9vw, 7.5rem);
  color: var(--c-lavender);
  text-shadow: 0 4px 24px rgb(43 13 62 / 0.25);
  margin-bottom: 1.5rem;
}

.hero__copy .body-copy {
  max-width: 34rem;
  color: rgb(255 255 255 / 0.8);
}

.hero__logo {
  margin-top: 2.5rem;
  width: 160px;
  height: auto;
}

.hero__media img {
  width: 100%;
  height: auto;
  aspect-ratio: 640 / 760;
  object-fit: cover;
  border-radius: 1.5rem;
  box-shadow: 0 30px 60px -20px rgb(43 13 62 / 0.45);
}

.hero__scroll {
  position: absolute;
  bottom: 2.5rem;
  left: 50%;
  translate: -50% 0;
  width: 2rem;
  color: var(--c-ribbon);
  animation: bob 2s ease-in-out infinite;
}

.hero__chat {
  position: absolute;
  bottom: 2.25rem;
  right: var(--gutter);
  padding: 0.55rem 1.1rem;
  border-radius: 999px;
  background: var(--c-white);
  color: var(--c-purple-deep);
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  text-decoration: none;
  box-shadow: 0 6px 18px rgb(43 13 62 / 0.2);
}

@keyframes bob {
  50% { translate: -50% 6px; }
}

@media (max-width: 760px) {
  .hero__grid { grid-template-columns: 1fr; }
  .hero__nav { position: static; flex-direction: row; flex-wrap: wrap; gap: 0.5rem 1rem; padding: 0 var(--gutter) 2rem; }
  .hero { flex-direction: column; align-items: stretch; padding-top: 1.5rem; }
}
</style>
