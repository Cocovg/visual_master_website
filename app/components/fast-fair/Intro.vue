<script setup lang="ts">
// Page title and the two introduction columns. Coordinates are pixels of the 1100 x 565 design.
// Everything sits between the same side margins, 138 px left and right: the title spans
// exactly the width of the two columns.
const { target: section, reveal } = useReveal({ threshold: 0.3, repeat: true })
</script>

<template>
  <DesignStage id="introduction" ref="section" :height="565" class="bg-night">
    <h1
      class="-ml-[0.04em] font-display text-[calc(min(100cqw,36rem)/5.8)] leading-none font-black tracking-[-0.01em] whitespace-nowrap text-frost uppercase desk:absolute desk:top-49 desk:left-132 desk:ml-0 desk:fs-142"
      :class="reveal('translate-y-[30%]')"
    >
      <!-- on phones the title runs exactly as wide as the text below: the text width (100cqw,
           capped at 36rem like the text) divided by the ink width of FAST & FAIR (5.8em) -->
      Fast &amp; Fair
    </h1>

    <div
      v-for="i in [0, 1]"
      :key="i"
      class="copy font-display text-sm leading-[1.4] text-[#8b7a9c] desk:absolute desk:top-234 desk:w-388 desk:fs-[10.3] desk:leading-[1.26] desk:text-[#7a6a8c] desk:[--para-gap:calc(var(--spacing)*13)]"
      :class="[i ? 'desk:left-574' : 'desk:left-138', reveal('translate-y-[12%]', i ? 'delay-300' : 'delay-150')]"
    >
      <p>{{ loremIntroA }}</p>
      <p>{{ loremIntroB }}</p>
    </div>
  </DesignStage>
</template>
