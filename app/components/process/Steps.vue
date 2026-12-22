<script setup lang="ts">
// The three steps, each on a purple band with a cut-out performer standing on its bottom
// edge, separated by dark gaps. Coordinates are pixels of each 1100 x 520 band.
// `gap`: the dark space above the band, in design pixels.
const steps = [
  {
    title: 'Simple & fast',
    titlePlace: 'desk:left-138',
    numberPlace: 'desk:left-0',
    copyPlace: 'desk:left-137 desk:w-331',
    img: { src: '/images/pr-gown.webp', alt: 'Red-haired woman in a patterned off-the-shoulder gown, sitting on the floor', width: 747, height: 843, place: 'desk:left-590 desk:w-421', from: 'translate-x-[20%]' },
    gap: 0,
  },
  {
    title: 'Add some flair',
    titlePlace: 'desk:right-142',
    numberPlace: 'desk:right-0',
    copyPlace: 'desk:left-522 desk:w-442',
    img: { src: '/images/pr-drummer.webp', srcset: '/images/pr-drummer.webp 444w, /images/pr-drummer@2x.webp 889w', sizes: '(min-width: 56.25rem) 27vw, 80vw', alt: 'Drummer in a denim shirt and patterned trousers, sitting on a stool with drumsticks raised', width: 444, height: 681, place: 'max-desk:w-[85%] desk:left-71 desk:w-309', from: '-translate-x-[20%]' },
    gap: 147,
  },
  {
    title: 'All out',
    titlePlace: 'desk:left-138',
    numberPlace: 'desk:left-0',
    copyPlace: 'desk:left-137 desk:w-331',
    img: { src: '/images/pr-guitarist.webp', srcset: '/images/pr-guitarist.webp 540w, /images/pr-guitarist@2x.webp 1080w', sizes: '(min-width: 56.25rem) 48vw, 80vw', alt: 'Guitarist in a suede jacket playing a signed acoustic guitar, seen from below', width: 540, height: 484, place: 'desk:left-540 desk:w-524', from: 'translate-x-[20%]' },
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
        <!-- the step number, small in light blue above the title (on its side of the band) -->
        <span
          class="mb-2 block text-[0.4em] leading-none tracking-[0.12em] text-ribbon desk:absolute desk:bottom-full desk:mb-10"
          :class="s.numberPlace"
        >{{ String(i + 1).padStart(2, '0') }}</span>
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
        :srcset="s.img.srcset"
        :sizes="s.img.sizes"
        :alt="s.img.alt"
        :width="s.img.width"
        :height="s.img.height"
        loading="lazy"
      >
    </DesignStage>
  </div>
</template>
