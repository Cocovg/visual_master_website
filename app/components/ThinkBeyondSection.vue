<script setup lang="ts">
// Each photo has a thin frame offset down-left. `float` sets the way each photo drifts:
// the big one up-left, the bow up-right, the tall one down-right. Positions are pixels of the 1100 x 953 design.
const photos = [
  { src: '/images/fill-greenscreen.webp', alt: 'Green-screen shoot with a performer in a green suit', width: 311, height: 311, place: 'w-[70%] aspect-square desk:left-460 desk:top-243 desk:w-237', float: '[--float-x:-3%] [--float-y:-3%] [--float-rot:-0.8deg]' },
  { src: '/images/fontys-bow.webp', alt: 'Model with a giant pink bow on a green-screen set', width: 166, height: 180, place: 'w-[45%] self-end aspect-[123/132] desk:left-805 desk:top-150 desk:w-123', float: '[--float-x:5%] [--float-y:-4%] [--float-rot:1.2deg] [--float-time:5s] [--float-delay:-2s]' },
  { src: '/images/rubber-greenscreen.webp', alt: 'Stylists preparing a model in a colourful outfit', width: 420, height: 642, place: 'w-1/2 aspect-[142/217] desk:left-815 desk:top-395 desk:w-142', float: '[--float-x:4%] [--float-y:3%] [--float-rot:-1deg] [--float-time:7s] [--float-delay:-4s]' },
]

const ribbon = [
  'M 452 568 L 710 568 C 785 568, 792 620, 764 680 C 717 780, 562 835, 427 818 C 287 800, 150 685, -10 592 L -400 400',
]
</script>

<template>
  <DesignStage id="think-beyond" :height="953" class="bg-night">
    <RibbonPath :paths="ribbon" :height="953" />

    <h2 v-dither class="font-display text-[clamp(2.25rem,11vw,3.5rem)] leading-[0.9] font-black text-frost uppercase desk:absolute desk:top-143 desk:left-143 desk:fs-78 desk:whitespace-nowrap">
      Think beyond
    </h2>

    <div class="copy text-sm leading-[1.4] text-[#a493b4] desk:absolute desk:top-244 desk:left-148 desk:w-220 desk:fs-[9.3] desk:leading-[1.15] desk:text-[#7d6990] desk:[--para-gap:calc(var(--spacing)*21)]">
      <p>{{ loremXL }}</p>
      <p>{{ loremXL }}</p>
    </div>

    <figure
      v-for="p in photos"
      :key="p.src"
      class="relative m-0 before:absolute before:inset-0 before:translate-x-[-8px] before:translate-y-[10px] before:border before:border-[#6d5a86] desk:absolute desk:before:translate-x-[calc(var(--spacing)*-11)] desk:before:translate-y-[calc(var(--spacing)*14)] desk:before:border-[max(1px,calc(var(--spacing)*1.5))]"
      :class="p.place"
    >
      <img class="relative z-10 size-full object-cover motion-safe:animate-float" :class="p.float" :src="p.src" :alt="p.alt" :width="p.width" :height="p.height" loading="lazy">
    </figure>

    <!-- label above the ribbon; the arrow sits on the ribbon below it -->
    <ArrowLink
      class="gap-4 self-start text-lg text-frost desk:absolute desk:top-498 desk:left-447 desk:w-276 desk:flex-col desk:items-end desk:gap-7 desk:fs-30 desk:[&>span]:self-start [&_svg]:h-[1.3em] [&_svg]:w-[1.6em] desk:[&_svg]:text-night"
      label="Get informed"
      :slide="230"
    />
  </DesignStage>
</template>
