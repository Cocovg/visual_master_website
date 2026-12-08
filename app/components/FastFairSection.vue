<script setup lang="ts">
// The ribbon starts as the "More results" button and loops out to the right.
const ribbon = [
  'M 160 655 L 700 655 C 790 655, 840 560, 885 548 C 930 538, 905 605, 835 662 C 765 718, 772 745, 845 712 C 945 668, 1040 580, 1110 505 L 1500 160',
]
</script>

<!-- Coordinates are pixels of the 1100 x 784 design. -->
<template>
  <DesignStage id="fast-fair" :height="784" class="bg-night text-white">
    <img
      class="absolute inset-0 -z-20 size-full object-cover opacity-45 desk:inset-auto desk:top-0 desk:left-3 desk:h-auto desk:w-1232 desk:opacity-90"
      src="/images/pyro-hologram.webp"
      alt=""
      width="1440"
      height="994"
      loading="lazy"
    >

    <!-- purple wash over the photo, darkest at the edges; the top and bottom fade fully into the
         same purple the sections above and below end in, so there is no visible seam -->
    <div
      class="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(31_3_37/0.7)_0%,rgb(31_3_37/0.1)_30%,rgb(31_3_37/0.15)_70%,rgb(31_3_37/0.6)_100%),linear-gradient(180deg,rgb(31_3_37)_0%,rgb(31_3_37/0.5)_8%,transparent_22%,transparent_80%,rgb(31_3_37/0.6)_92%,rgb(31_3_37)_100%)]"
      aria-hidden="true"
    />

    <div class="hidden desk:absolute desk:top-128 desk:left-47 desk:block desk:h-569 desk:w-1000 desk:border-[max(1px,calc(var(--spacing)*1.5))] desk:border-[rgb(225_220_240/0.7)]" aria-hidden="true" />

    <RibbonPath :paths="ribbon" :height="784" />

    <h2
      v-dither
      class="relative isolate self-start font-display text-[clamp(3rem,15vw,5rem)] leading-[0.86] font-black tracking-[0.02em] text-frost uppercase desk:absolute desk:top-192 desk:left-136 desk:fs-76"
    >
      <!-- both words are spaced out to the same width, as in the design -->
      <span class="tracking-[0.108em]">Fast</span><br><span class="tracking-[0.226em]">Fair</span>
      <!-- big Inter ampersand straddling both lines, tucked behind the T and R -->
      <span class="absolute top-[-0.1em] left-[1.25em] -z-[5] font-display text-[2.2em] leading-none font-bold tracking-normal text-amp desk:-top-24 desk:left-171 desk:fs-176" aria-label="and">&amp;</span>
    </h2>

    <div class="copy text-[11px] leading-[1.42] text-[#ddd3e6] desk:absolute desk:top-340 desk:left-136 desk:w-384 desk:fs-[11] desk:leading-[1.19] desk:[--para-gap:calc(var(--spacing)*13)]">
      <p>{{ loremXL }}</p>
      <p>{{ loremXL }}</p>
    </div>

    <ArrowLink
      class="z-10 h-12 gap-4 self-start justify-between rounded-full bg-ribbon pr-4 pl-5 text-base text-ink desk:absolute desk:top-632 desk:left-122 desk:h-46 desk:w-297 desk:pr-6 desk:pl-18 desk:fs-[19.5] [&_svg]:h-[1.7em] [&_svg]:w-[2.3em]"
      to="/fast-fair"
      label="More results"
      :slide="65"
    />
  </DesignStage>
</template>
