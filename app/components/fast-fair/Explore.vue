<script setup lang="ts">
// Closing call to action. Coordinates are pixels of the 1100 x 470 design.
const { target: section, reveal } = useReveal({ threshold: 0.35, repeat: true })
</script>

<template>
  <DesignStage id="process" ref="section" :height="470" class="bg-night">
    <!-- dark purple letters with a thin white outline; the second line is indented -->
    <h2
      class="flex flex-col font-display text-[clamp(2.25rem,11vw,4rem)] leading-[1.05] font-black text-[#250345] uppercase [paint-order:stroke_fill] [-webkit-text-stroke:3px_#fdf4fe] desk:absolute desk:top-46 desk:left-138 desk:fs-104 desk:leading-[1.19] desk:[-webkit-text-stroke-width:calc(var(--spacing)*5)]"
    >
      <span :class="reveal('-translate-x-[25%]')">Explore your</span>
      <span class="desk:ml-104" :class="reveal('translate-x-[25%]', 'delay-150')">possibilities</span>
    </h2>

    <ArrowLink
      to="#contact"
      class="gap-4 self-start text-lg leading-none tracking-[0.03em] text-frost desk:absolute desk:top-281 desk:left-201 desk:w-466 desk:flex-col desk:items-end desk:gap-18 desk:fs-41 desk:[&>span]:self-start [&_svg]:h-[1.3em] [&_svg]:w-[1.6em]"
      label="Start your proces"
      :slide="160"
    />
  </DesignStage>
</template>
