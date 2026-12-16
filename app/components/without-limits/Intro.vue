<script setup lang="ts">
// Page title, introduction, the turning "microwave" clip of Anneke and two text columns.
// Coordinates are pixels of the 1100 x 1359 design.
const title = useReveal({ threshold: 0.3, repeat: true })
const clip = useReveal({ threshold: 0.3, repeat: true })
const columns = useReveal({ threshold: 0.05, repeat: true }) // plays as soon as the text starts to show

// The ribbon flows in from the left, dips behind Anneke and rises again off the right edge.
const ribbon = [
  'M -60 700 C -53 699, -34 695, -21 692 C -8 689, 5 686, 18 683 C 31 680, 44 677, 57 675 C 70 672, 83 670, 97 668 C 110 666, 123 665, 136 664 C 149 663, 163 663, 176 663 C 189 664, 202 665, 215 666 C 229 668, 242 670, 255 673 C 268 676, 280 679, 293 683 C 306 686, 319 690, 331 695 C 344 699, 356 704, 369 709 C 381 714, 393 719, 405 725 C 417 731, 428 737, 440 744 C 451 751, 462 758, 473 766 C 484 773, 495 781, 505 789 C 516 797, 526 806, 537 814 C 548 822, 558 830, 569 837 C 580 845, 591 853, 602 860 C 614 867, 625 874, 637 880 C 648 887, 660 893, 672 899 C 684 905, 695 911, 708 917 C 720 922, 732 927, 745 931 C 757 936, 770 940, 783 942 C 795 945, 808 947, 822 949 C 835 950, 848 950, 861 950 C 874 950, 888 949, 901 948 C 914 946, 927 944, 940 942 C 953 940, 966 937, 979 933 C 992 930, 1005 926, 1017 922 C 1030 918, 1042 913, 1055 909 C 1067 904, 1079 898, 1091 893 C 1104 887, 1116 881, 1127 875 C 1139 870, 1155 863, 1160 860',
]
</script>

<template>
  <DesignStage id="introduction" :height="1359" class="bg-night">
    <RibbonPath :paths="ribbon" :height="1359" />

    <!-- the title and introduction play together -->
    <div :ref="title.target" class="pointer-events-none absolute inset-x-0 top-0 h-[32%]" aria-hidden="true" />
    <h1
      class="font-display text-[calc(min(100cqw,36rem)/4.907)] leading-[0.9] font-black text-frost uppercase desk:absolute desk:top-59 desk:left-134 desk:fs-165 desk:leading-[0.794]"
      :class="title.reveal('translate-y-[30%]')"
    >
      <!-- per-line letter-spacing so both words are as wide as in the design. On mobile both
           words run exactly as wide as the text below: the font size is the text width (the section's
           inner width, 100cqw, capped at 36rem like the text) divided
           by the ink width of WITHOUT (4.907em), and LIMITS is spaced and nudged to match it. -->
      <span class="-ml-[0.01em] block tracking-[-0.01em] desk:ml-0">Without</span>
      <span class="-ml-[0.04em] block tracking-[0.3033em] desk:ml-0 desk:tracking-[0.277em]">Limits</span>
    </h1>

    <div
      class="copy font-display text-sm leading-[1.4] text-[#8b7a9c] desk:absolute desk:top-381 desk:left-247 desk:w-604 desk:fs-[10.3] desk:leading-[1.26] desk:text-[#7a6a8c] desk:[--para-gap:calc(var(--spacing)*12)]"
      :class="title.reveal('translate-y-[12%]', 'delay-150')"
    >
      <p>{{ loremIntroA }}</p>
      <p>{{ loremIntroB }}</p>
    </div>

    <!-- Anneke turning in the fur stole: a seamless transparent loop that plays forward and back (a still frame with reduced motion) -->
    <div :ref="clip.target" class="w-1/2 self-center desk:absolute desk:top-600 desk:left-392 desk:w-260">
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

    <!-- trigger: starts exactly where the text starts (design y 1063) -->
    <div :ref="columns.target" class="pointer-events-none absolute inset-x-0 top-[78.2%] bottom-0" aria-hidden="true" />
    <div
      v-for="i in [0, 1]"
      :key="i"
      class="copy font-display text-sm leading-[1.4] text-[#8b7a9c] desk:absolute desk:top-1063 desk:w-392 desk:fs-[10.3] desk:leading-[1.26] desk:text-[#7a6a8c] desk:[--para-gap:calc(var(--spacing)*12)]"
      :class="[i ? 'desk:left-560' : 'desk:left-128', columns.reveal('translate-y-[12%]', i ? 'delay-150' : '')]"
    >
      <p>{{ loremIntroA }}</p>
      <p>{{ loremIntroB }}</p>
    </div>
  </DesignStage>
</template>
