<script setup lang="ts">
// The three steps, each on a purple band with a cut-out performer standing on its bottom
// edge, separated by dark gaps. Coordinates are pixels of each 1100 x 520 band.
// `gap`: the dark space above the band, in design pixels.
const steps = [
  {
    title: 'Simple & fast',
    titlePlace: 'desk:left-138',
    copyPlace: 'desk:left-137 desk:w-331',
    img: { src: '/images/pr-charlotte.webp', alt: 'Performer in a feathered corset and satin skirt, swinging a white feather boa', width: 780, height: 925, place: 'desk:left-573 desk:w-465', from: 'translate-x-[20%]' },
    gap: 0,
  },
  {
    title: 'Add some flair',
    titlePlace: 'desk:right-142',
    copyPlace: 'desk:left-522 desk:w-442',
    img: { src: '/images/pr-drummer.webp', alt: 'Smiling drummer in a denim shirt, drumsticks raised', width: 943, height: 725, place: 'desk:left-0 desk:w-561', from: '-translate-x-[20%]' },
    gap: 147,
  },
  {
    title: 'All out',
    titlePlace: 'desk:left-138',
    copyPlace: 'desk:left-137 desk:w-331',
    img: { src: '/images/pr-guitarist.webp', alt: 'Guitarist in a suede jacket playing a signed acoustic guitar', width: 787, height: 825, place: 'desk:left-567 desk:w-471', from: 'translate-x-[20%]' },
    gap: 139,
  },
]
const reveals = steps.map(() => useReveal({ threshold: 0.35, repeat: true }))
</script>

<template>
  <div class="bg-night pb-[calc(min(100vw,1600px)*181/1100)]">
    <DesignStage
      v-for="(s, i) in steps"
      :key="s.title"
      :ref="(el) => { reveals[i]!.target.value = el as unknown as HTMLElement }"
      :height="520"
      class="bg-grape [&>.stage]:pb-0"
      :style="{ marginTop: `calc(min(100vw, 1600px) * ${s.gap} / 1100)` }"
    >
      <h2
        class="font-display text-[clamp(2.25rem,11vw,3.5rem)] leading-[0.9] font-black text-frost uppercase desk:absolute desk:top-75 desk:fs-76 desk:whitespace-nowrap"
        :class="[s.titlePlace, reveals[i]!.reveal('translate-y-[30%]')]"
      >
        {{ s.title }}
      </h2>

      <div
        class="copy font-display text-sm leading-[1.4] text-[#ece4f6] desk:absolute desk:top-150 desk:fs-[10.3] desk:leading-[1.26] desk:[--para-gap:calc(var(--spacing)*12)]"
        :class="[s.copyPlace, reveals[i]!.reveal('translate-y-[12%]', 'delay-150')]"
      >
        <p>{{ loremIntroA }}</p>
        <p>{{ loremIntroB }}</p>
      </div>

      <img
        class="-mb-px w-4/5 self-center desk:absolute desk:bottom-0 desk:mb-0"
        :class="[s.img.place, reveals[i]!.reveal(s.img.from, 'delay-300')]"
        :src="s.img.src"
        :alt="s.img.alt"
        :width="s.img.width"
        :height="s.img.height"
        loading="lazy"
      >
    </DesignStage>
  </div>
</template>
