<script setup lang="ts">
// Three 3D models of Dylan, each seen from another angle and turning as you scroll, with the ribbon looping
// around them and a word next to each. Coordinates are pixels of the 1100 x 1580 design.
const ribbon = [
  'M -60 330 C -55 325, -42 311, -33 301 C -24 291, -15 281, -6 271 C 3 261, 11 251, 20 241 C 30 231, 39 222, 48 212 C 57 203, 67 194, 77 185 C 87 176, 97 168, 107 160 C 118 152, 128 144, 139 138 C 150 131, 162 124, 174 119 C 185 113, 197 109, 210 105 C 222 101, 234 97, 247 95 C 259 93, 272 91, 285 91 C 297 90, 310 91, 321 93 C 333 94, 345 97, 355 101 C 365 105, 374 110, 381 116 C 388 122, 394 129, 397 137 C 401 144, 402 153, 401 162 C 400 171, 397 181, 393 190 C 388 200, 382 210, 375 219 C 368 229, 359 238, 351 248 C 342 257, 333 266, 323 275 C 314 284, 304 293, 294 302 C 284 311, 274 320, 264 328 C 254 337, 243 345, 233 354 C 223 362, 212 370, 202 379 C 192 387, 182 395, 172 404 C 162 413, 152 421, 144 430 C 135 439, 127 448, 121 457 C 114 466, 109 475, 106 484 C 102 492, 101 501, 102 508 C 102 515, 105 522, 110 527 C 114 531, 121 535, 129 536 C 137 538, 147 538, 157 536 C 167 535, 178 531, 190 528 C 201 524, 213 519, 224 514 C 236 508, 248 502, 259 497 C 271 491, 283 485, 295 479 C 307 473, 319 466, 331 460 C 342 455, 354 449, 366 443 C 378 437, 391 432, 403 426 C 415 421, 427 415, 439 410 C 452 405, 464 400, 476 395 C 488 390, 501 385, 513 380 C 526 375, 538 370, 550 365 C 563 360, 575 355, 588 350 C 600 346, 613 341, 625 336 C 638 331, 650 327, 663 322 C 675 317, 688 313, 700 308 C 713 304, 725 299, 738 294 C 750 290, 763 285, 775 281 C 788 276, 800 272, 813 267 C 825 263, 838 258, 850 254 C 863 249, 875 244, 888 240 C 901 236, 913 231, 926 227 C 938 222, 951 218, 964 214 C 976 210, 989 207, 1002 203 C 1015 200, 1027 197, 1040 194 C 1053 192, 1066 190, 1078 189 C 1091 188, 1104 188, 1115 189 C 1127 189, 1138 191, 1148 194 C 1158 197, 1167 202, 1174 207 C 1181 213, 1187 220, 1190 227 C 1193 234, 1194 243, 1193 251 C 1192 260, 1188 269, 1184 277 C 1179 285, 1171 294, 1163 301 C 1156 309, 1146 317, 1136 324 C 1126 331, 1116 338, 1105 345 C 1095 353, 1084 360, 1073 367 C 1063 375, 1052 383, 1042 391 C 1031 399, 1021 408, 1011 416 C 1001 425, 991 434, 981 443 C 971 451, 961 460, 952 469 C 942 478, 932 487, 922 496 C 912 505, 902 513, 891 522 C 881 530, 871 538, 860 546 C 849 554, 839 562, 828 570 C 817 577, 806 584, 794 591 C 783 598, 772 605, 760 612 C 749 619, 738 626, 727 633 C 716 640, 705 647, 695 654 C 686 662, 676 670, 669 678 C 661 686, 654 695, 650 703 C 645 712, 642 721, 642 730 C 642 739, 643 747, 647 755 C 651 763, 657 770, 665 776 C 672 782, 682 786, 692 790 C 702 794, 714 796, 726 799 C 738 801, 750 802, 763 803 C 776 804, 789 804, 802 805 C 815 806, 828 807, 841 809 C 855 810, 868 812, 881 814 C 894 816, 907 819, 920 822 C 932 824, 945 828, 958 832 C 971 835, 984 839, 996 843 C 1009 847, 1021 852, 1034 856 C 1046 860, 1058 865, 1070 869 C 1081 874, 1092 879, 1102 883 C 1112 888, 1121 893, 1128 897 C 1134 902, 1140 907, 1142 912 C 1144 916, 1144 921, 1141 925 C 1139 930, 1133 934, 1126 937 C 1119 941, 1110 944, 1100 947 C 1089 949, 1078 951, 1066 953 C 1054 955, 1041 956, 1028 957 C 1015 958, 1001 958, 988 959 C 975 959, 962 959, 948 959 C 935 959, 922 959, 908 959 C 895 958, 882 958, 868 958 C 855 957, 842 957, 828 957 C 815 957, 802 956, 788 956 C 775 956, 762 956, 748 956 C 735 955, 722 955, 708 955 C 695 955, 682 955, 668 955 C 655 955, 642 955, 628 955 C 615 955, 602 955, 588 955 C 575 955, 562 955, 548 955 C 535 955, 522 955, 509 955 C 495 955, 482 955, 469 956 C 455 956, 442 956, 429 957 C 415 957, 402 958, 389 959 C 375 960, 362 961, 349 963 C 336 964, 323 966, 310 968 C 296 970, 283 972, 270 975 C 257 978, 245 981, 232 984 C 219 988, 206 992, 194 996 C 182 1001, 170 1005, 158 1011 C 147 1016, 135 1022, 125 1029 C 115 1036, 106 1043, 98 1051 C 90 1060, 83 1069, 78 1078 C 73 1088, 69 1098, 67 1109 C 66 1119, 66 1130, 68 1141 C 70 1152, 73 1163, 78 1174 C 83 1184, 90 1194, 97 1204 C 105 1213, 113 1222, 123 1231 C 132 1239, 142 1247, 153 1255 C 163 1262, 174 1269, 185 1276 C 196 1283, 207 1290, 218 1297 C 229 1304, 239 1312, 249 1320 C 259 1327, 268 1336, 276 1345 C 284 1354, 292 1363, 297 1373 C 303 1383, 307 1394, 310 1404 C 312 1414, 313 1424, 312 1434 C 310 1443, 307 1452, 302 1460 C 297 1467, 290 1474, 282 1478 C 274 1483, 265 1486, 255 1488 C 244 1489, 233 1489, 222 1487 C 211 1486, 199 1483, 188 1478 C 177 1474, 165 1469, 154 1463 C 143 1457, 131 1450, 120 1443 C 109 1436, 98 1429, 87 1422 C 76 1414, 65 1407, 54 1399 C 43 1392, 32 1384, 21 1377 C 9 1370, -2 1363, -14 1357 C -25 1350, -41 1341, -48 1337 C -56 1332, -58 1331, -60 1330',
]

// first from high above, the middle one from half-way up and mostly from behind,
// the last at eye level. `angle` is the turn shown with the model mid-screen (0 = facing you).
const players = [
  { word: 'Re-use', box: 'desk:top-20 desk:left-127 desk:w-360 desk:h-585', angle: 25, tilt: 55, sweep: 220, from: '-translate-x-[30%]' },
  { word: 'Adaptable', box: 'desk:top-460 desk:left-547 desk:w-360 desk:h-535', angle: 150, tilt: 18, sweep: -260, from: 'translate-x-[30%]' },
  { word: 'Unrestricted', box: 'desk:top-980 desk:left-55 desk:w-360 desk:h-495', angle: 30, tilt: 0, sweep: 300, from: '-translate-x-[30%]' },
]

const words = [
  { text: 'Re-use', place: 'desk:top-87 desk:left-528', from: 'translate-x-[40%]' },
  { text: 'Adaptable', place: 'desk:top-825 desk:left-138', from: '-translate-x-[40%]' },
  { text: 'Unrestricted', place: 'desk:top-1290 desk:left-420', from: 'translate-x-[40%]' },
]

// each third of the section plays its player and word when it comes into view (desktop)
const parts = players.map(() => useReveal({ threshold: 0.3, repeat: true }))

// On phones only the first model shows, with one word centred under it. Every third of a
// turn (by scrolling or dragging) the next word slides in; turning back brings the last one back.
const current = ref(0)
function onTurn(degrees: number) {
  current.value = ((Math.round(degrees / 120) % 3) + 3) % 3
}
// where each word waits: the one before above, the one after below
function wordState(i: number) {
  if (i === current.value) return 'max-desk:opacity-100 max-desk:translate-y-0'
  return i === (current.value + 2) % 3 ? 'max-desk:opacity-0 max-desk:-translate-y-full' : 'max-desk:opacity-0 max-desk:translate-y-full'
}
</script>

<template>
  <DesignStage :height="1580" class="bg-night">
    <RibbonPath :paths="ribbon" :height="1580" />

    <div
      v-for="(p, i) in parts"
      :key="i"
      :ref="(el) => { p.target.value = el as HTMLElement }"
      class="pointer-events-none absolute inset-x-0 h-1/3"
      :style="{ top: `${i * 33.33}%` }"
      aria-hidden="true"
    />

    <!-- phones: the first model with one word centred under it. On desktop these wrappers
         disappear (display: contents) and everything is placed on the design grid. -->
    <div class="-mt-10 w-full desk:contents">
      <div class="mx-auto aspect-[360/560] w-3/4 desk:absolute desk:mx-0 desk:aspect-auto" :class="[players[0]!.box, parts[0]!.reveal(players[0]!.from)]">
        <TurntableModel
          class="size-full"
          src="/models/dylan.glb"
          label="3D model of Dylan playing a blue electric guitar, turning slowly"
          :angle="players[0]!.angle"
          :tilt="players[0]!.tilt"
          :sweep="players[0]!.sweep"
          @turn="onTurn"
        />
      </div>
      <div class="mt-6 grid overflow-hidden py-1 text-center desk:contents">
        <p
          v-for="(w, i) in words"
          :key="w.text"
          class="font-display text-[clamp(2rem,10vw,3.5rem)] leading-none font-black text-[#250345] uppercase [grid-area:1/1] [paint-order:stroke_fill] [-webkit-text-stroke:3px_#fdf4fe] tracking-[-0.03em] max-desk:transition-[opacity,translate] max-desk:duration-500 max-desk:ease-[cubic-bezier(0.22,1,0.36,1)] desk:absolute desk:text-left desk:fs-73 desk:[-webkit-text-stroke-width:calc(var(--spacing)*4)]"
          :class="[w.place, wordState(i), parts[i]!.reveal(w.from, 'delay-150')]"
        >
          {{ w.text }}
        </p>
      </div>
    </div>

    <!-- the other two models, on desktop only -->
    <div
      v-for="(p, i) in players.slice(1)"
      :key="p.word"
      class="hidden desk:absolute desk:block"
      :class="[p.box, parts[i + 1]!.reveal(p.from)]"
    >
      <TurntableModel
        class="size-full"
        src="/models/dylan.glb"
        label="3D model of Dylan playing a blue electric guitar, turning slowly"
        :angle="p.angle"
        :tilt="p.tilt"
        :sweep="p.sweep"
      />
    </div>
  </DesignStage>
</template>
