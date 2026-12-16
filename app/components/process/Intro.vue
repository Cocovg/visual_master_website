<script setup lang="ts">
// Page title, the studio photo with text, two overlapping behind-the-scenes photos with text,
// and the outlined "Get started". Coordinates are pixels of the 1100 x 1414 design.
const top = useReveal({ threshold: 0.3, repeat: true })
const middle = useReveal({ threshold: 0.3, repeat: true })
const end = useReveal({ threshold: 0.4, repeat: true })

// The ribbon snakes down along the left edge, behind the two photos.
const ribbon = [
  'M -25 516 C -14 525, 23 546, 41 566 C 59 585, 78 611, 82 631 C 85 651, 74 672, 61 686 C 49 700, 27 706, 8 717 C -10 728, -49 742, -49 754 C -49 765, -16 787, 8 787 C 33 787, 65 765, 98 754 C 131 742, 166 730, 205 717 C 243 704, 297 684, 327 676 C 357 669, 372 664, 385 672 C 398 680, 405 706, 405 725 C 405 744, 404 767, 385 787 C 365 806, 327 823, 286 840 C 246 856, 179 870, 139 885 C 100 900, 70 911, 49 930 C 28 948, 12 975, 12 995 C 12 1015, 17 1038, 49 1048 C 81 1059, 156 1056, 205 1059 C 254 1062, 309 1058, 344 1065 C 379 1072, 401 1086, 413 1102 C 426 1117, 429 1143, 417 1159 C 406 1175, 386 1187, 344 1196 C 301 1205, 226 1208, 164 1212 C 101 1216, 0 1219, -33 1220',
]
</script>

<template>
  <DesignStage id="introduction" :height="1414" class="bg-night">
    <RibbonPath :paths="ribbon" :height="1414" />

    <div :ref="top.target" class="pointer-events-none absolute inset-x-0 top-0 h-[40%]" aria-hidden="true" />
    <h1
      class="-ml-[0.04em] font-display text-[calc(min(100cqw,36rem)/4.736)] leading-[0.9] font-black text-frost uppercase desk:absolute desk:top-30 desk:left-130 desk:ml-0 desk:fs-178"
      :class="top.reveal('translate-y-[30%]')"
    >
      <!-- on phones the word runs exactly as wide as the text below: the text width (100cqw,
           capped at 36rem like the text) divided by the ink width of PROCESS (4.736em) -->
      Process
    </h1>

    <div
      class="copy font-display text-sm leading-[1.4] text-[#b4a9c4] desk:absolute desk:top-255 desk:left-137 desk:w-358 desk:fs-[10.3] desk:leading-[1.26] desk:[--para-gap:calc(var(--spacing)*12)]"
      :class="top.reveal('translate-y-[12%]', 'delay-150')"
    >
      <p>{{ loremIntroA }}</p>
      <p>{{ loremIntroB }}</p>
    </div>

    <img
      class="w-full desk:absolute desk:top-252 desk:left-547 desk:w-415"
      :class="top.reveal('translate-x-[15%]', 'delay-300')"
      src="/images/pr-studio.webp"
      alt="Crew at a mixing desk previewing a 3D-scanned performer on two monitors"
      width="543"
      height="407"
      loading="lazy"
    >

    <div :ref="middle.target" class="pointer-events-none absolute inset-x-0 top-[44%] h-[34%]" aria-hidden="true" />
    <div class="relative hidden w-full desk:contents">
      <img
        class="hidden w-1/2 desk:absolute desk:block desk:top-653 desk:left-137 desk:w-241"
        :class="middle.reveal('-translate-x-[20%]')"
        src="/images/pr-scan.webp"
        alt="Hand on a mouse while a dress is modelled in 3D on screen"
        width="316"
        height="422"
        loading="lazy"
      >
      <img
        class="hidden mt-[20%] -ml-[10%] w-1/2 desk:absolute desk:block desk:top-794 desk:left-326 desk:m-0 desk:w-244"
        :class="middle.reveal('translate-y-[20%]', 'delay-150')"
        src="/images/pr-dress.webp"
        alt="A stylist adjusting a pink ruffled dress on a mannequin in a green-screen studio"
        width="319"
        height="426"
        loading="lazy"
      >
    </div>

    <div
      class="copy font-display text-sm leading-[1.4] text-[#b4a9c4] desk:absolute desk:top-629 desk:left-628 desk:w-334 desk:fs-[10.3] desk:leading-[1.26] desk:[--para-gap:calc(var(--spacing)*12)]"
      :class="middle.reveal('translate-y-[12%]', 'delay-300')"
    >
      <p>{{ loremIntroA }}</p>
      <p>{{ loremIntroB }}</p>
    </div>

    <!-- dark purple letters with a thin white outline, right aligned -->
    <div :ref="end.target" class="pointer-events-none absolute inset-x-0 bottom-0 h-[22%]" aria-hidden="true" />
    <h2
      class="flex flex-col items-end self-end font-display text-[clamp(2.25rem,12vw,4rem)] leading-[0.95] font-black text-[#250345] uppercase [paint-order:stroke_fill] [-webkit-text-stroke:3px_#fdf4fe] desk:absolute desk:top-1083 desk:right-136 desk:fs-104 desk:[-webkit-text-stroke-width:calc(var(--spacing)*5)]"
    >
      <span :class="end.reveal('translate-x-[30%]')">Get</span>
      <span :class="end.reveal('translate-x-[20%]', 'delay-150')">started</span>
    </h2>
  </DesignStage>
</template>
