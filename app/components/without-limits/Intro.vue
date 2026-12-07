<script setup lang="ts">
// Page title, introduction, the turning "microwave" clip of Anneke and two text columns.
// Coordinates are pixels of the 1100 x 1555 design.
const title = useReveal({ threshold: 0.3, repeat: true })
const clip = useReveal({ threshold: 0.3, repeat: true })
const columns = useReveal({ threshold: 0.3, repeat: true })
</script>

<template>
  <DesignStage id="introduction" :height="1555" class="bg-night">
    <!-- the title and introduction play together -->
    <div :ref="title.target" class="pointer-events-none absolute inset-x-0 top-0 h-[32%]" aria-hidden="true" />
    <h1
      class="font-display text-[clamp(3rem,14vw,5rem)] leading-[0.9] font-black text-frost uppercase desk:absolute desk:top-59 desk:left-134 desk:fs-165 desk:leading-[0.794]"
      :class="title.reveal('translate-y-[30%]')"
    >
      <!-- per-line letter-spacing so both words are as wide as in the design -->
      <span class="block tracking-[-0.01em]">Without</span>
      <span class="block tracking-[0.277em]">Limits</span>
    </h1>

    <div
      class="copy font-display text-sm leading-[1.4] text-[#8b7a9c] desk:absolute desk:top-381 desk:left-247 desk:w-604 desk:fs-[10.3] desk:leading-[1.26] desk:text-[#7a6a8c] desk:[--para-gap:calc(var(--spacing)*12)]"
      :class="title.reveal('translate-y-[12%]', 'delay-150')"
    >
      <p>{{ loremIntroA }}</p>
      <p>{{ loremIntroB }}</p>
    </div>

    <!-- Anneke turning in the fur stole: a seamless transparent loop that plays forward and back (a still frame with reduced motion) -->
    <div :ref="clip.target" class="w-3/5 self-center desk:absolute desk:top-645 desk:left-433 desk:w-320">
      <picture :class="clip.reveal('scale-90')" class="block">
        <source srcset="/images/anneke-microwave-poster.webp" media="(prefers-reduced-motion: reduce)">
        <img
          class="w-full"
          src="/images/anneke-microwave.webp"
          alt="Anneke turning on the spot while holding a white fur stole"
          width="560"
          height="847"
          loading="lazy"
        >
      </picture>
    </div>

    <div :ref="columns.target" class="pointer-events-none absolute inset-x-0 bottom-0 h-[21%]" aria-hidden="true" />
    <div
      v-for="i in [0, 1]"
      :key="i"
      class="copy font-display text-sm leading-[1.4] text-[#8b7a9c] desk:absolute desk:top-1259 desk:w-392 desk:fs-[10.3] desk:leading-[1.26] desk:text-[#7a6a8c] desk:[--para-gap:calc(var(--spacing)*12)]"
      :class="[i ? 'desk:left-560' : 'desk:left-128', columns.reveal('translate-y-[12%]', i ? 'delay-300' : 'delay-150')]"
    >
      <p>{{ loremIntroA }}</p>
      <p>{{ loremIntroB }}</p>
    </div>
  </DesignStage>
</template>
