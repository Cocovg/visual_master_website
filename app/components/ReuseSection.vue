<script setup lang="ts">
const ribbon = [
  // from the top right, past the woman, out to the right
  'M 1500 120 L 1110 175 C 990 190, 890 235, 865 320 C 840 420, 935 520, 1000 615 C 1050 690, 1080 750, 1110 790 L 1300 1100',
  // from the left, behind the guitarist, through the arrow and back out right
  'M -400 495 L -10 495 C 110 480, 195 525, 210 620 C 225 760, 250 900, 320 1020 C 360 1085, 395 1060, 412 960 C 440 843, 475 808, 560 808 L 860 808 C 925 808, 925 852, 862 882 C 760 932, 652 980, 652 1050 C 652 1112, 762 1132, 902 1122 C 1002 1112, 1062 1062, 1110 1000 L 1400 700',
  // second loop down the left edge
  'M -400 640 L -10 640 C 60 700, 100 900, 140 1050 C 160 1120, 200 1180, 240 1200',
]

// Both photos slide in from outside the frame: the guitarist from the left, the woman from the right.
// It plays again every time you come back to this section.
const { target: section, reveal } = useReveal({ repeat: true })

// The "Get informed" arrow sits on the second line. It stays dark purple until that line has
// drawn itself up to the arrow, then turns light blue.
const ribbonEl = ref<{ fractionAt: (i: number, x: number, y: number) => number } | null>(null)
// where the arrow starts on the line, in design px
const ARROW_AT = { x: 470, y: 806 }
let arrowFraction = 0
let drawn = 1
const arrowLit = ref(true)
function onRibbon(progress: number[]) {
  drawn = progress[1] ?? 1
  arrowLit.value = drawn >= arrowFraction
}
onMounted(() => {
  arrowFraction = ribbonEl.value?.fractionAt(1, ARROW_AT.x, ARROW_AT.y) ?? 0
  arrowLit.value = drawn >= arrowFraction
})
</script>

<!-- Coordinates are pixels of the 1100 x 1183 design. -->
<template>
  <DesignStage
    id="without-limits"
    ref="section"
    :height="1183"
    class="bg-[linear-gradient(180deg,#22062e_0,#7a5a82_3rem,#d8c5d8_7rem,#ddc8da_100%)] desk:bg-[linear-gradient(180deg,#1f0325_0%,#3a1c45_8%,#7e6a87_20%,#b9a4bb_28%,#d5c2d2_36%,#d5c2d2_100%)] [&>.stage]:pt-32 desk:[&>.stage]:pt-0"
  >
    <!-- the ribbon is the same dark purple as the title here -->
    <RibbonPath ref="ribbonEl" :paths="ribbon" :height="1183" color="stroke-ink" @progress="onRibbon" />

    <!-- on mobile "without limits" runs exactly as wide as the text: the text width divided by
         the ink width of that line (8.613em), nudged left by its side bearing. On phones "limits" gets
         its own line, and the title sits in front of the guitarist. -->
    <h2 class="relative z-10 mt-20 -ml-[0.01em] font-display text-[min(calc((100vw-3rem)/8.613),4.18rem)] leading-[0.86] font-black text-ink uppercase desk:absolute desk:top-318 desk:left-135 desk:mt-0 desk:ml-0 desk:fs-66">
      Re-use<br>without<br class="desk:hidden"> limits
    </h2>

    <!-- on phones the guitarist steps out to the right and up behind the title, for a playful
         zigzag with the woman below -->
    <img
      class="-mt-28 ml-[33%] w-2/3 self-start desk:absolute desk:top-448 desk:left-33 desk:mt-0 desk:ml-0 desk:w-407"
      :class="reveal('-translate-x-[120%]')"
      src="/images/sss-guitar.webp"
      alt="Man playing an acoustic guitar, seen from above"
      width="709"
      height="900"
      loading="lazy"
    >

    <div class="copy text-sm leading-[1.3] text-[#4b3a5a] desk:absolute desk:top-450 desk:left-475 desk:w-205 desk:fs-[9] desk:leading-[1.11] desk:[--para-gap:calc(var(--spacing)*10)]">
      <p>{{ loremMidPlus }}</p>
      <p>{{ loremMidPlus }}</p>
    </div>

    <!-- label on top, arrow underneath sitting on the ribbon (turns light blue once the dark ribbon has drawn in under it) -->
    <ArrowLink
      class="gap-4 self-start text-lg whitespace-nowrap text-ink desk:absolute desk:top-736 desk:left-475 desk:w-202 desk:flex-col desk:items-end desk:gap-9 desk:fs-26 desk:[&>span]:self-start [&_svg]:transition-colors [&_svg]:duration-300 [&_svg]:h-[1.6em] [&_svg]:w-[1.9em]"
      to="/without-limits"
      label="Get informed"
      :class="{ 'desk:[&_svg]:text-ribbon': arrowLit }"
      :slide="160"
    />

    <img
      class="w-3/5 self-end desk:absolute desk:top-341 desk:left-749 desk:w-273"
      :class="reveal('translate-x-[125%]', 'delay-200')"
      src="/images/reuse-fur.webp"
      alt="Woman in a long skirt swinging a white fur stole, seen from above"
      width="523"
      height="704"
      loading="lazy"
    >
  </DesignStage>
</template>
