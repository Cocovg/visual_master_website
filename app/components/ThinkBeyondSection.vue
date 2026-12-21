<script setup lang="ts">
// Each photo has a thin frame offset down-left. `float` sets the way each photo drifts:
// the big one up-left, the bow up-right, the tall one down-right. Positions are pixels of the 1100 x 953 design.
const photos = [
  { src: '/images/tb-flag.webp', alt: 'Performer in a green suit kneeling with a striped flag, watched by a crew member on a green-screen set', width: 474, height: 474, place: 'w-[70%] aspect-square desk:left-460 desk:top-243 desk:w-237', float: '[--float-x:-3%] [--float-y:-3%] [--float-rot:-0.8deg]' },
  { src: '/images/tb-bow.webp', alt: 'Model in a striped white gown and a giant pink bow on a green-screen set, being filmed on a phone', width: 372, height: 399, place: 'w-[45%] self-end aspect-[123/132] desk:left-805 desk:top-150 desk:w-123', float: '[--float-x:5%] [--float-y:-4%] [--float-rot:1.2deg] [--float-time:5s] [--float-delay:-2s]' },
  { src: '/images/rubber-greenscreen.webp', alt: 'Stylists preparing a model in a colourful outfit', width: 420, height: 642, place: 'hidden desk:block w-1/2 aspect-[142/217] desk:left-815 desk:top-395 desk:w-142', float: '[--float-x:4%] [--float-y:3%] [--float-rot:-1deg] [--float-time:7s] [--float-delay:-4s]' },
]

// "Animated square images": when the section comes into view each photo grows out of a
// small square at its centre, one after another, with the picture settling from a zoom
// inside it; its offset frame follows just after. It plays again every time you come back.
const { target: section, shown, armed } = useReveal({ threshold: 0.3, repeat: true })

const ribbon = [
  'M 452 568 L 710 568 C 785 568, 792 620, 764 680 C 717 780, 562 835, 427 818 C 287 800, 150 685, -10 592 L -400 400',
]
</script>

<template>
  <DesignStage id="think-beyond" ref="section" :height="953" class="bg-night">
    <RibbonPath :paths="ribbon" :height="953" />

    <h2 class="font-display text-[clamp(2.25rem,11vw,3.5rem)] leading-[0.9] font-black text-frost uppercase desk:absolute desk:top-143 desk:left-136 desk:fs-78 desk:whitespace-nowrap">
      Think beyond
    </h2>

    <div class="copy text-sm leading-[1.4] text-[#a493b4] desk:absolute desk:top-244 desk:left-138 desk:w-220 desk:fs-[9.3] desk:leading-[1.15] desk:text-[#7d6990] desk:[--para-gap:calc(var(--spacing)*21)]">
      <p>{{ loremXL }}</p>
      <p>{{ loremXL }}</p>
    </div>

    <!-- label above the ribbon; the arrow sits on the ribbon below it. Placed before the photos so
         that on mobile it comes right after the text, above the pictures. -->
    <ArrowLink
      class="gap-4 self-start text-lg text-frost desk:absolute desk:top-498 desk:left-447 desk:w-276 desk:flex-col desk:items-end desk:gap-7 desk:fs-30 desk:[&>span]:self-start [&_svg]:h-[1.3em] [&_svg]:w-[1.6em] desk:[&_svg]:text-night"
      to="/think-beyond"
      label="Get informed"
      :slide="230"
    />

    <figure
      v-for="(p, i) in photos"
      :key="p.src"
      class="square-pop relative m-0 before:absolute before:inset-0 before:translate-x-[-8px] before:translate-y-[10px] before:border before:border-[#6d5a86] desk:absolute desk:before:translate-x-[calc(var(--spacing)*-11)] desk:before:translate-y-[calc(var(--spacing)*14)] desk:before:border-[max(1px,calc(var(--spacing)*1.5))]"
      :class="[p.place, { 'square-armed': armed, 'square-in': shown }]"
      :style="{ '--n': i }"
    >
      <span class="square-img relative z-10 block size-full motion-safe:animate-float" :class="p.float">
        <img class="size-full object-cover" :src="p.src" :alt="p.alt" :width="p.width" :height="p.height" loading="lazy">
      </span>
    </figure>
  </DesignStage>
</template>

<style scoped>
/* hidden: each photo is a small square at its own centre, its frame not there yet */
.square-armed .square-img {
  clip-path: inset(42% 42% 42% 42%);
}
.square-armed .square-img img {
  scale: 1.35;
}
.square-armed::before {
  opacity: 0;
}
/* in: the square opens up to the full photo, one photo after the other */
.square-armed.square-in .square-img {
  clip-path: inset(0 0 0 0);
  transition: clip-path 0.9s cubic-bezier(0.65, 0, 0.35, 1) calc(var(--n) * 0.18s);
}
.square-armed.square-in .square-img img {
  scale: 1;
  transition: scale 1.3s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--n) * 0.18s);
}
.square-armed.square-in::before {
  opacity: 1;
  transition: opacity 0.5s ease calc(0.6s + var(--n) * 0.18s);
}
</style>
