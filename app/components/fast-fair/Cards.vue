<script setup lang="ts">
// The three purple cards with the ribbon looping behind them and two cut-out performers.
// Coordinates are pixels of the 1100 x 1980 design (this section starts 1000 px down the page).
const cards = [
  {
    title: ['New IP'],
    place: 'order-1 desk:left-141 desk:top-108 desk:w-637 desk:h-332 desk:pt-16 desk:pr-10 desk:pl-19',
    copy: 'desk:w-598 desk:mt-6 desk:[--para-gap:calc(var(--spacing)*13)]',
    from: '-translate-x-[40%]',
  },
  {
    title: ['Legal', 'protection'],
    place: 'order-3 desk:left-372 desk:top-490 desk:w-590 desk:h-476 desk:pt-23 desk:pr-27 desk:pl-30',
    copy: 'desk:w-534 desk:mt-0 desk:[--para-gap:calc(var(--spacing)*26)]',
    from: 'translate-x-[40%]',
  },
  {
    title: ['Make new', 'work possible'],
    place: 'order-4 desk:left-141 desk:top-1014 desk:w-634 desk:h-611 desk:pt-24 desk:pl-28',
    copy: 'desk:w-528 desk:mt-29 desk:[--para-gap:calc(var(--spacing)*12)]',
    from: '-translate-x-[40%]',
  },
]

// The ribbon, drawn in on scroll: one continuous line, as in the design. It runs behind the
// cards and the performers: from the top-left arc down behind "New IP", a U-turn into
// "Legal protection", up past the first performer and off the right edge, back in for a small
// loop under "Legal protection", down its left side behind "Make new work possible", round
// the big loop on its right, under the dancer and off to the right.
const ribbon = [
  'M -40 150 C 21 112, 90 35, 143 36 C 184 37, 229 68, 252 110 C 289 178, 243 364, 262 450 C 275 507, 288 561, 320 585 C 347 606, 390 609, 430 600 C 487 588, 545 520, 619 480 C 714 428, 874 310, 958 322 C 1016 330, 1059 387, 1092 440 C 1132 506, 1158 616, 1160 700 C 1161 778, 1134 862, 1110 925 C 1091 976, 1070 1036, 1040 1055 C 1020 1068, 997 1071, 970 1060 C 914 1038, 848 875, 760 830 C 669 783, 519 757, 430 790 C 348 820, 286 927, 238 1000 C 196 1064, 165 1139, 150 1200 C 138 1247, 131 1291, 140 1330 C 149 1367, 168 1418, 200 1430 C 241 1445, 319 1401, 380 1370 C 452 1333, 520 1254, 600 1215 C 681 1176, 807 1118, 866 1137 C 906 1150, 940 1200, 945 1240 C 951 1286, 920 1348, 877 1400 C 809 1482, 611 1551, 524 1640 C 455 1711, 372 1811, 376 1870 C 379 1910, 422 1960, 460 1966 C 513 1974, 595 1883, 674 1840 C 770 1788, 923 1663, 996 1677 C 1043 1686, 1067 1744, 1095 1790 C 1128 1845, 1145 1923, 1170 1990',
]

// On mobile the performers sit between the cards (order-*); on desktop everything is placed absolutely.
// Cards slide in from the side and the performers from below, every time you scroll to them.
// Each card watches itself, so a card only plays once a third of it is on screen.
const reveals = cards.map(() => useReveal({ threshold: 0.33, repeat: true }))
const top = reveals[0]!
const bottom = reveals[2]!
</script>

<template>
  <DesignStage :height="1980" bleed class="bg-night">
    <RibbonPath :paths="ribbon" :height="1980" />

    <article
      v-for="(c, i) in cards"
      :key="c.title.join(' ')"
      class="relative rounded-2xl bg-grape p-6 text-frost desk:absolute desk:rounded-[calc(var(--spacing)*16)] desk:p-0"
      :ref="(el) => { reveals[i]!.target.value = el as HTMLElement }"
      :class="[c.place, reveals[i]!.reveal(c.from)]"
    >
      <h2 class="font-display text-[clamp(2rem,9vw,3rem)] leading-[1.1] font-black uppercase desk:fs-[56.5] desk:leading-[1.22]">
        <template v-for="(line, l) in c.title" :key="line">
          <br v-if="l">{{ line }}
        </template>
      </h2>
      <div
        class="copy mt-4 font-display text-sm leading-[1.4] text-[#d6c9f6] desk:fs-[10.2] desk:leading-[1.27]"
        :class="c.copy"
      >
        <p>{{ loremIntroA }}</p>
        <p>{{ loremIntroB }}</p>
      </div>
    </article>

    <!-- performers: the outer box slides in, the photo inside floats gently -->
    <div
      class="order-2 w-1/2 self-end desk:absolute desk:top-130 desk:left-668 desk:w-244"
      :class="top.reveal('translate-y-[40%]', 'delay-300')"
    >
      <img
        class="w-full motion-safe:animate-float [--float-x:2%] [--float-y:-2.5%] [--float-rot:1deg] [--float-time:7s]"
        src="/images/ff-experiment.webp"
        alt="Performer in a lace dress, oversized jacket and blue bucket hat"
        width="321"
        height="625"
        loading="lazy"
      >
    </div>
    <div
      class="order-5 w-1/2 self-center desk:absolute desk:top-1390 desk:left-622 desk:w-252"
      :class="bottom.reveal('translate-y-[40%]', 'delay-300')"
    >
      <img
        class="w-full motion-safe:animate-float [--float-x:-2%] [--float-y:-3%] [--float-rot:-1deg] [--float-time:6s] [--float-delay:-3s]"
        src="/images/ff-xillan.webp"
        alt="Dancer reaching up with both hands, seen from above"
        width="336"
        height="659"
        loading="lazy"
      >
    </div>
  </DesignStage>
</template>
