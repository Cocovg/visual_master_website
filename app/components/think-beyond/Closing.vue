<script setup lang="ts">
// Closing call to action: outlined "Get creative", the link to start, and the two guitarists
// with the ribbon weaving behind them. Coordinates are pixels of the 1100 x 970 design.
const cta = useReveal({ threshold: 0.3, repeat: true })
const players = useReveal({ threshold: 0.25, repeat: true })

const ribbon = [
  'M -17 329 C 7 329, 93 324, 130 329 C 166 333, 192 342, 203 355 C 214 368, 211 391, 195 406 C 178 422, 123 436, 104 450 C 85 463, 75 479, 82 489 C 89 499, 113 512, 147 510 C 181 509, 235 492, 285 480 C 336 468, 398 445, 450 437 C 502 428, 567 424, 597 428 C 626 432, 633 448, 627 458 C 621 469, 603 477, 562 493 C 521 509, 426 535, 381 553 C 335 572, 301 591, 290 605 C 278 620, 288 636, 311 640 C 335 644, 372 637, 432 627 C 493 617, 595 595, 675 579 C 754 564, 855 541, 908 536 C 961 532, 984 542, 995 553 C 1005 565, 1005 584, 969 605 C 933 627, 817 660, 778 683 C 739 706, 729 724, 735 744 C 741 763, 770 789, 813 800 C 856 811, 940 807, 995 809 C 1049 810, 1117 809, 1142 809',
]
</script>

<template>
  <DesignStage id="process" :height="970" class="bg-night">
    <RibbonPath :paths="ribbon" :height="970" />

    <div :ref="cta.target" class="pointer-events-none absolute inset-x-0 top-0 h-[32%]" aria-hidden="true" />
    <!-- dark purple letters with a thin white outline -->
    <h2
      class="font-display text-[clamp(2.25rem,11vw,4rem)] leading-none font-black whitespace-nowrap text-[#250345] uppercase [paint-order:stroke_fill] [-webkit-text-stroke:3px_#fdf4fe] desk:absolute desk:top-88 desk:left-197 desk:fs-103 desk:[-webkit-text-stroke-width:calc(var(--spacing)*5)]"
      :class="cta.reveal('translate-x-[15%]')"
    >
      Get creative
    </h2>

    <ArrowLink
      to="#contact"
      class="gap-4 self-start text-lg leading-none tracking-[0.03em] text-frost desk:absolute desk:top-218 desk:left-136 desk:w-466 desk:flex-col desk:items-end desk:gap-18 desk:fs-41 desk:[&>span]:self-start [&_svg]:h-[1.3em] [&_svg]:w-[1.6em]"
      label="Start your proces"
      :slide="160"
    />

    <div :ref="players.target" class="pointer-events-none absolute inset-x-0 bottom-0 h-[60%]" aria-hidden="true" />
    <img
      class="w-4/5 self-start desk:absolute desk:top-323 desk:left-92 desk:w-547"
      :class="players.reveal('-translate-x-[20%]')"
      src="/images/tb-guitarists.webp"
      alt="Two shots of a guitarist in a flame-patterned shirt playing a white electric guitar"
      width="717"
      height="840"
      loading="lazy"
    >
  </DesignStage>
</template>
