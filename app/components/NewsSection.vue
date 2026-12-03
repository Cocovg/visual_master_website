<script setup lang="ts">
const images = [
  { src: '/images/fill-greenscreen.png', alt: 'Green-screen shoot with a performer in a green suit' },
  { src: '/images/rubber-greenscreen.jpg', alt: 'Stylists preparing a model in a colourful outfit' },
  { src: '/images/fontys-bow.png', alt: 'Model with a giant pink bow on a green-screen set' },
]

const articles = images.map((image, i) => ({
  id: i + 1,
  title: 'Bringing stadium data to life:',
  excerpt:
    'What if watching football could answer your questions in real-time? Not "who is that number 8?" ten minutes after a substitution, or endless debates about whether your midfielder is actually having a bad game.',
  image,
}))
</script>

<template>
  <section id="process" class="news section">
    <div class="container">
      <h2 class="display news__title">Latest news</h2>

      <div class="news__frame">
        <article v-for="a in articles" :key="a.id" class="news__card">
          <img :src="a.image.src" :alt="a.image.alt" width="400" height="260">
          <h3>{{ a.title }}</h3>
          <p>{{ a.excerpt }}</p>
          <a href="#" class="news__more">Read more</a>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.news {
  padding: 7rem 0 8rem;
  background: linear-gradient(180deg, #cfc4df 0%, #ddd4e8 100%);
}

.news__title {
  font-size: clamp(2.25rem, 5vw, 3.75rem);
  color: var(--c-purple-deep);
  margin-bottom: 1rem;
}

.news__frame {
  border: 1px solid rgb(59 16 96 / 0.35);
  padding: clamp(1.5rem, 4vw, 3.5rem);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
  gap: clamp(1.25rem, 3vw, 3rem);
}

.news__card {
  background: var(--c-card);
  border-radius: 0.75rem;
  padding: 1.25rem 1.25rem 1.5rem;
  display: flex;
  flex-direction: column;
  box-shadow: 0 18px 40px -22px rgb(43 13 62 / 0.45);
  transition: transform 0.2s ease;
}

.news__card:hover { transform: translateY(-4px); }

.news__card img {
  width: 100%;
  height: auto;
  aspect-ratio: 400 / 260;
  object-fit: cover;
  border-radius: 0.4rem;
}

.news__card h3 {
  font-family: var(--font-display);
  font-weight: 900;
  font-stretch: 115%;
  text-transform: uppercase;
  font-size: 1rem;
  line-height: 1.1;
  margin: 1.1rem 0 0.6rem;
}

.news__card p {
  font-size: 0.85rem;
  margin: 0 0 1.5rem;
  flex: 1;
}

.news__more {
  align-self: center;
  padding: 0.45rem 1.2rem;
  border-radius: 999px;
  background: var(--c-white);
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  text-decoration: none;
  box-shadow: 0 4px 12px rgb(43 13 62 / 0.15);
}
</style>
