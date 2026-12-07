<script setup lang="ts">
// Three 3D models of Dylan, each seen from another angle and turning as you scroll, with the ribbon looping
// around them and a word next to each. Coordinates are pixels of the 1100 x 1690 design.
const ribbon = [
  'M -40 300 C 23 240, 82 156, 150 120 C 207 90, 279 77, 330 82 C 369 86, 421 103, 430 125 C 438 144, 419 174, 400 200 C 368 242, 283 289, 230 330 C 184 365, 137 396, 100 430 C 69 458, 23 491, 22 515 C 21 533, 41 556, 60 562 C 89 571, 138 541, 190 520 C 272 487, 396 413, 500 370 C 600 329, 700 301, 800 268 C 900 236, 1029 188, 1100 175 C 1138 168, 1173 156, 1190 170 C 1207 184, 1211 234, 1200 260 C 1187 291, 1132 304, 1100 335 C 1064 370, 1040 423, 1000 460 C 958 499, 905 526, 850 560 C 786 599, 691 645, 640 680 C 608 702, 568 719, 565 740 C 563 756, 579 779, 600 790 C 637 811, 733 795, 800 800 C 867 805, 946 802, 1000 820 C 1041 834, 1068 863, 1100 880 C 1128 895, 1180 907, 1180 920 C 1180 932, 1138 947, 1100 955 C 1019 972, 824 953, 700 955 C 593 957, 490 956, 400 965 C 326 973, 259 979, 200 1000 C 147 1019, 90 1046, 60 1080 C 36 1108, 20 1148, 20 1180 C 20 1208, 35 1235, 50 1260 C 67 1288, 89 1315, 120 1340 C 162 1373, 253 1391, 290 1430 C 319 1461, 341 1507, 340 1540 C 339 1568, 322 1603, 300 1615 C 276 1628, 232 1621, 200 1610 C 165 1598, 134 1563, 100 1540 C 67 1518, 30 1491, 0 1475 C -22 1463, -40 1458, -60 1450',
]

const players = [
  { word: 'Re-use', box: 'desk:top-20 desk:left-127 desk:w-360 desk:h-585', angle: 25, tilt: 2, sweep: 220, from: '-translate-x-[30%]' },
  { word: 'Adaptable', box: 'desk:top-460 desk:left-547 desk:w-360 desk:h-535', angle: -40, tilt: -20, sweep: -260, from: 'translate-x-[30%]' },
  { word: 'Unrestricted', box: 'desk:top-1090 desk:left-55 desk:w-360 desk:h-495', angle: 60, tilt: 40, sweep: 300, from: '-translate-x-[30%]' },
]

const words = [
  { text: 'Re-use', place: 'desk:top-87 desk:left-528', from: 'translate-x-[40%]' },
  { text: 'Adaptable', place: 'desk:top-825 desk:left-138', from: '-translate-x-[40%]' },
  { text: 'Unrestricted', place: 'desk:top-1343 desk:left-420', from: 'translate-x-[40%]' },
]

// each third of the section plays its player and word when it comes into view
const parts = players.map(() => useReveal({ threshold: 0.3, repeat: true }))
</script>

<template>
  <DesignStage :height="1690" class="bg-night">
    <RibbonPath :paths="ribbon" :height="1690" />

    <div
      v-for="(p, i) in parts"
      :key="i"
      :ref="(el) => { p.target.value = el as HTMLElement }"
      class="pointer-events-none absolute inset-x-0 h-1/3"
      :style="{ top: `${i * 33.33}%` }"
      aria-hidden="true"
    />

    <template v-for="(p, i) in players" :key="p.word">
      <div class="aspect-[360/560] w-3/4 self-center desk:absolute desk:aspect-auto" :class="[p.box, parts[i]!.reveal(p.from)]">
        <TurntableModel
          class="size-full"
          src="/models/dylan.glb"
          label="3D model of Dylan playing a blue electric guitar, turning slowly"
          :angle="p.angle"
          :tilt="p.tilt"
          :sweep="p.sweep"
        />
      </div>
      <p
        class="font-display text-[clamp(2rem,10vw,3.5rem)] leading-none font-black text-[#250345] uppercase [paint-order:stroke_fill] [-webkit-text-stroke:3px_#fdf4fe] tracking-[-0.03em] desk:absolute desk:fs-73 desk:[-webkit-text-stroke-width:calc(var(--spacing)*4)]"
        :class="[words[i]!.place, parts[i]!.reveal(words[i]!.from, 'delay-150')]"
      >
        {{ words[i]!.text }}
      </p>
    </template>
  </DesignStage>
</template>
