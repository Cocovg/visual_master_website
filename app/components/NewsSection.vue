<script setup lang="ts">
const images = [
  { src: '/images/news-fontys.webp', alt: 'Model with a giant pink bow on a green-screen set' },
  { src: '/images/news-pyro.webp', alt: 'Hologram of a guitarist on stage' },
  { src: '/images/news-fill.webp', alt: 'Green-screen shoot with a performer in a green suit' },
]

const articles = images.map((image, i) => ({
  id: i + 1,
  title: 'Bringing stadium data to life:',
  excerpt:
    'What if watching football could answer your questions in real-time? Not "who is that number 8?" ten minutes after a substitution, or endless debates about whether your midfielder is actually having a bad game. What if you could just tap a player and know?',
  image,
}))
</script>

<template>
  <section id="process" class="news section">
    <div class="stage">
      <h2 class="abs display news__title" style="--x: 5; --y: 14.6; --w: 60">Latest news</h2>

      <div class="abs news__frame" style="--x: 4.7; --y: 22.6; --w: 90.9">
        <article v-for="a in articles" :key="a.id" class="news__card">
          <img :src="a.image.src" :alt="a.image.alt" width="260" height="216" loading="lazy">
          <h3>{{ a.title }}</h3>
          <p>{{ a.excerpt }}</p>
          <span class="news__ellipsis" aria-hidden="true">…</span>
          <a href="#" class="news__more">Read more</a>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.news {
  background:
    radial-gradient(ellipse 60% 50% at 50% 40%, #d9c8da 0%, transparent 70%),
    #d1c9dd;
}

.news .stage { aspect-ratio: 1100 / 906; }

.news__title {
  font-size: calc(80 * var(--u));
  line-height: 0.9;
  letter-spacing: -0.005em;
  color: #24082f;
}

.news__frame {
  aspect-ratio: 1000 / 512;
  border: max(1px, calc(2 * var(--u))) solid #6b5577;
  display: grid;
  grid-template-columns: repeat(3, calc(231 * var(--u)));
  justify-content: space-evenly;
  align-items: center;
}

.news__card {
  display: flex;
  flex-direction: column;
  height: calc(414 * var(--u));
  padding: calc(18 * var(--u)) calc(20 * var(--u)) calc(22 * var(--u));
  border-radius: calc(10 * var(--u));
  background: var(--c-card);
  box-shadow: 0 calc(3 * var(--u)) calc(8 * var(--u)) rgb(43 13 62 / 0.18);
  color: #1e0a2c;
  transition: transform 0.2s ease;
}

.news__card:hover { transform: translateY(-4px); }

.news__card img {
  align-self: center;
  width: calc(130 * var(--u));
  height: calc(108 * var(--u));
  object-fit: cover;
  border-radius: calc(9 * var(--u));
}

.news__card h3 {
  font-family: var(--font-display);
  font-weight: 900;
  text-transform: uppercase;
  font-size: calc(16 * var(--u));
  line-height: 1.2;
  margin: calc(24 * var(--u)) 0 calc(6 * var(--u));
}

.news__card p {
  font-size: max(10px, calc(10.5 * var(--u)));
  line-height: 1.25;
  margin: 0;
}

.news__ellipsis {
  font-size: calc(10 * var(--u));
  margin-top: calc(12 * var(--u));
  flex: 1;
}

.news__more {
  align-self: center;
  display: grid;
  place-items: center;
  width: calc(100 * var(--u));
  height: calc(40 * var(--u));
  border-radius: calc(12 * var(--u));
  background: #f6f6fa;
  color: #8a8aa0;
  font-size: max(9px, calc(9.5 * var(--u)));
  font-weight: 700;
  text-transform: uppercase;
  text-decoration: none;
  box-shadow: 0 calc(3 * var(--u)) calc(8 * var(--u)) rgb(43 13 62 / 0.2);
}

@media (max-width: 899px) {
  .news__title { font-size: clamp(2.25rem, 11vw, 3.5rem); }
  .news__frame { aspect-ratio: auto; display: flex; flex-direction: column; gap: 1.5rem; padding: 1.5rem; }
  .news__card { height: auto; padding: 1.25rem; border-radius: 0.75rem; }
  .news__card img { width: 100%; height: auto; aspect-ratio: 130 / 108; border-radius: 0.5rem; }
  .news__card h3 { font-size: 1.1rem; margin: 1.25rem 0 0.5rem; }
  .news__card p { font-size: 0.875rem; }
  .news__ellipsis { font-size: 1rem; margin: 0.5rem 0 1rem; }
  .news__more { width: 8rem; height: 2.5rem; border-radius: 0.75rem; font-size: 0.75rem; }
}
</style>
