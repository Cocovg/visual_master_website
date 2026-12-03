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
    <div class="stage">
      <img
        class="abs hero__person"
        style="--x: 44.5; --y: 1; --w: 55"
        src="/images/anneke-hero.webp"
        alt="Anneke sitting on the floor"
        width="840"
        height="1014"
        fetchpriority="high"
      >

      <nav class="abs hero__nav" style="--x: 70; --y: 6.5; --w: 25.5" aria-label="Main">
        <a v-for="item in nav" :key="item.href" :href="item.href">{{ item.label }}</a>
      </nav>

      <h1 class="abs display hero__title" style="--x: 12.7; --y: 14.5; --w: 42">Visual<br>Master</h1>

      <div class="abs copy hero__copy" style="--x: 12.7; --y: 42; --w: 35">
        <p>{{ loremLong }}</p>
      </div>

      <img class="abs hero__logo" style="--x: 12.7; --y: 83; --w: 17.7" src="/images/4dr-logo.svg" alt="4DR studios" width="538" height="186">

      <a href="#get-inspired" class="abs hero__scroll" style="--x: 48; --y: 91.5; --w: 4" aria-label="Scroll down">
        <svg viewBox="0 0 40 20" aria-hidden="true"><path d="M4 4l16 12L36 4" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </a>

      <a href="#contact" class="abs hero__chat" style="--x: 86.8; --y: 90.3; --w: 9.8">Let's chat</a>
    </div>
  </section>
</template>

<style scoped>
.hero {
  background:
    radial-gradient(ellipse 45% 70% at 58% 62%, #b3a8ad 0%, rgb(179 168 173 / 0) 70%),
    linear-gradient(100deg, #7a6a9e 0%, #8a7ca6 45%, #7d6f9f 100%);
}

.hero .stage { aspect-ratio: 1100 / 661; }

.hero__person {
  height: auto;
  filter: drop-shadow(0 calc(20 * var(--u)) calc(30 * var(--u)) rgb(43 13 62 / 0.3));
}

.hero__nav {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: calc(9 * var(--u));
}

.hero__nav a {
  font-family: var(--font-body);
  font-weight: 600;
  font-size: max(11px, calc(14 * var(--u)));
  line-height: 1.3;
  text-transform: uppercase;
  text-decoration: none;
  color: #eef0fb;
}

.hero__nav a:hover { color: var(--c-ribbon); }

.hero__title {
  font-size: calc(95 * var(--u));
  line-height: 0.76;
  letter-spacing: 0.07em;
  color: var(--c-title-blue);
}

.hero__copy {
  font-size: max(11px, calc(10 * var(--u)));
  line-height: 1.45;
  color: rgb(222 216 236 / 0.8);
}

.hero__logo { height: auto; }

.hero__scroll { color: #9fc8ec; }
.hero__scroll svg { width: 100%; height: auto; }

.hero__chat {
  display: grid;
  place-items: center;
  height: calc(41 * var(--u));
  border-radius: calc(12 * var(--u));
  background: #fbfbfe;
  color: #8a86a0;
  font-size: max(10px, calc(11 * var(--u)));
  font-weight: 600;
  text-transform: uppercase;
  text-decoration: none;
  box-shadow: 0 calc(4 * var(--u)) calc(14 * var(--u)) rgb(43 13 62 / 0.25);
}

@media (max-width: 899px) {
  .hero .stage { padding-top: 1.5rem; }
  .hero__nav { order: -1; flex-direction: row; flex-wrap: wrap; justify-content: flex-end; gap: 0.4rem 1rem; }
  .hero__title { font-size: clamp(3rem, 15vw, 5rem); }
  .hero__person { order: 5; width: 100%; }
  .hero__logo { width: 9rem; }
  .hero__scroll { display: none; }
  .hero__chat { position: fixed; z-index: 10; inset: auto 1rem 1rem auto; height: 2.5rem; padding: 0 1.25rem; border-radius: 0.75rem; }
}
</style>
