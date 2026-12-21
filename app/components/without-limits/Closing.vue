<script setup lang="ts">
// WITT dancer with a text column, then the closing call to action.
// Coordinates are pixels of the 1100 x 1160 design.
const dancer = useReveal({ threshold: 0.3, repeat: true })
const cta = useReveal({ threshold: 0.35, repeat: true })
</script>

<template>
  <DesignStage id="process" :height="1160" class="bg-night">
    <div :ref="dancer.target" class="pointer-events-none absolute inset-x-0 top-0 h-[55%]" aria-hidden="true" />
    <div :ref="cta.target" class="pointer-events-none absolute inset-x-0 bottom-0 h-[45%]" aria-hidden="true" />

    <!-- the dancer steps in from the right, then sways gently (desktop only); his ink fills the right
         column, 570 to 962 -->
    <div class="hidden desk:absolute desk:block desk:top-82 desk:left-458 desk:w-512" :class="dancer.reveal('translate-x-[30%]', 'delay-150')">
      <img
        class="w-full motion-safe:animate-float [--float-x:-1.5%] [--float-y:-2%] [--float-rot:1.5deg] [--float-time:6.5s]"
        src="/images/wl-witt.webp"
        srcset="/images/wl-witt.webp 719w, /images/wl-witt@2x.webp 1438w"
        sizes="(min-width: 56.25rem) 51vw, 60vw"
        alt="WITT dancer in a white shirt, beige trousers and big black boots, kicking one leg out"
        width="719"
        height="709"
        loading="lazy"
      >
    </div>

    <div
      class="copy font-display text-sm leading-[1.4] text-[#8b7a9c] desk:absolute desk:top-225 desk:left-138 desk:w-392 desk:fs-[10.3] desk:leading-[1.26] desk:text-[#7a6a8c] desk:[--para-gap:calc(var(--spacing)*12)]"
      :class="dancer.reveal('translate-y-[12%]')"
    >
      <p>{{ loremIntroA }}</p>
      <p>{{ loremIntroB }}</p>
    </div>

    <!-- dark purple letters with a thin white outline; the second line is indented -->
    <h2
      class="order-2 flex flex-col font-display text-[clamp(2.25rem,11vw,4rem)] leading-[1.05] font-black text-[#250345] uppercase [paint-order:stroke_fill] [-webkit-text-stroke:3px_#fdf4fe] desk:absolute desk:top-712 desk:left-134 desk:fs-104 desk:leading-[1.19] desk:[-webkit-text-stroke-width:calc(var(--spacing)*5)]"
    >
      <span :class="cta.reveal('-translate-x-[25%]')">Re-use your</span>
      <span class="desk:ml-178" :class="cta.reveal('translate-x-[25%]', 'delay-150')">creativity</span>
    </h2>

    <ArrowLink
      to="/process"
      class="order-2 gap-4 self-start text-lg leading-none tracking-[0.03em] text-frost desk:absolute desk:top-957 desk:left-133 desk:w-466 desk:flex-col desk:items-end desk:gap-18 desk:fs-41 desk:[&>span]:self-start [&_svg]:h-[1.3em] [&_svg]:w-[1.6em]"
      label="Start your proces"
      :slide="160"
    />
  </DesignStage>
</template>
