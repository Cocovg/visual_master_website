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

<!-- Coordinates are pixels of the 1100 x 906 design. -->
<template>
  <DesignStage id="process" :height="906" class="bg-[#c8c5d6] bg-[radial-gradient(ellipse_55%_50%_at_45%_35%,#d3c4d5_0%,transparent_75%)]">
    <h2 class="font-display text-[clamp(2.25rem,11vw,3.5rem)] leading-[0.9] font-black text-night uppercase desk:absolute desk:top-132 desk:left-55 desk:fs-80">
      Latest news
    </h2>

    <div class="flex flex-col gap-6 border border-[#6b5577] p-6 desk:absolute desk:top-205 desk:left-52 desk:grid desk:h-512 desk:w-1000 desk:grid-cols-[repeat(3,calc(var(--spacing)*231))] desk:items-center desk:gap-x-64 desk:border-[max(1px,calc(var(--spacing)*2))] desk:p-0 desk:pl-86">
      <article
        v-for="a in articles"
        :key="a.id"
        class="flex flex-col rounded-xl bg-card p-5 text-night shadow-[0_3px_8px_rgb(43_13_62/0.18)] transition-transform duration-200 hover:-translate-y-1 desk:h-414 desk:rounded-10 desk:px-20 desk:pt-18 desk:pb-22"
      >
        <img
          class="aspect-[130/108] w-full self-center rounded-lg object-cover desk:h-108 desk:w-130 desk:rounded-9"
          :src="a.image.src"
          :alt="a.image.alt"
          width="260"
          height="216"
          loading="lazy"
        >
        <h3 class="mt-5 mb-2 font-display text-lg leading-[1.2] font-black uppercase desk:mt-24 desk:mb-6 desk:fs-[18.5]">{{ a.title }}</h3>
        <p class="text-sm leading-[1.25] desk:fs-[10.5]">{{ a.excerpt }}</p>
        <span class="my-2 text-base desk:mt-12 desk:mb-0 desk:flex-1 desk:fs-10" aria-hidden="true">…</span>
        <a
          href="#"
          class="grid h-10 w-32 place-items-center self-center rounded-xl bg-pill text-xs font-bold text-pill-text uppercase no-underline shadow-[0_3px_8px_rgb(43_13_62/0.2)] desk:h-40 desk:w-100 desk:rounded-12 desk:fs-[9.5]"
        >Read more</a>
      </article>
    </div>
  </DesignStage>
</template>
