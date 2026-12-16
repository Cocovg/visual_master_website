<script setup lang="ts">
// The three purple cards with the ribbon looping behind them and two cut-out performers.
// Coordinates are pixels of the 1100 x 1980 design (this section starts 1000 px down the page).
const cards = [
  {
    title: ['New IP'],
    place: 'order-1 desk:left-138 desk:top-108 desk:w-637 desk:h-332 desk:pt-16 desk:pr-10 desk:pl-19',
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
    place: 'order-5 desk:left-138 desk:top-1014 desk:w-634 desk:h-611 desk:pt-24 desk:pl-28',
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
  'M -40 150 C -35 146, -18 135, -7 127 C 3 119, 13 110, 24 102 C 35 94, 46 86, 57 79 C 68 72, 79 66, 91 61 C 102 56, 114 51, 126 49 C 138 48, 151 48, 162 50 C 174 52, 186 57, 196 63 C 207 69, 217 77, 225 86 C 233 96, 240 106, 246 118 C 252 129, 255 141, 258 154 C 261 166, 263 179, 264 192 C 265 205, 265 219, 265 232 C 265 245, 264 259, 263 272 C 263 285, 262 299, 261 312 C 261 325, 260 339, 260 352 C 259 365, 259 378, 260 392 C 260 405, 261 418, 263 431 C 264 444, 266 458, 269 470 C 272 483, 276 496, 281 508 C 285 520, 291 532, 297 543 C 304 553, 312 563, 321 571 C 330 579, 341 585, 352 589 C 364 594, 376 596, 388 597 C 401 597, 414 596, 426 593 C 438 591, 451 586, 463 581 C 475 576, 486 569, 497 563 C 509 556, 519 548, 530 541 C 541 533, 552 525, 563 518 C 574 510, 585 503, 596 495 C 607 488, 619 481, 630 474 C 641 467, 653 460, 664 453 C 676 446, 687 440, 698 433 C 710 426, 721 419, 733 412 C 744 405, 756 399, 767 392 C 779 386, 791 379, 802 373 C 814 367, 826 361, 838 355 C 850 350, 863 345, 875 341 C 888 337, 900 333, 913 332 C 925 330, 938 329, 951 331 C 963 332, 975 335, 987 340 C 998 345, 1009 352, 1020 359 C 1030 367, 1039 376, 1048 385 C 1057 395, 1065 405, 1073 416 C 1081 427, 1088 438, 1094 450 C 1101 461, 1106 473, 1112 485 C 1117 497, 1122 510, 1126 522 C 1131 535, 1134 548, 1138 560 C 1141 573, 1144 586, 1147 599 C 1149 612, 1151 625, 1153 639 C 1155 652, 1156 665, 1157 678 C 1157 692, 1157 705, 1157 718 C 1156 731, 1155 745, 1154 758 C 1152 771, 1150 784, 1147 797 C 1145 810, 1141 823, 1138 836 C 1135 849, 1131 861, 1127 874 C 1123 887, 1118 899, 1114 912 C 1109 924, 1105 937, 1100 949 C 1095 961, 1089 974, 1083 985 C 1077 996, 1070 1008, 1063 1017 C 1055 1027, 1046 1036, 1036 1041 C 1026 1047, 1015 1051, 1004 1052 C 993 1053, 982 1051, 971 1046 C 960 1042, 950 1035, 940 1027 C 930 1020, 922 1010, 913 1000 C 904 990, 896 980, 888 969 C 880 959, 872 948, 864 937 C 856 927, 848 916, 839 906 C 831 896, 822 886, 813 877 C 803 868, 793 859, 783 851 C 772 843, 761 836, 750 830 C 738 823, 726 818, 714 813 C 702 808, 689 804, 676 800 C 664 796, 651 793, 638 790 C 625 787, 612 785, 599 783 C 585 781, 572 780, 559 779 C 546 778, 532 778, 519 779 C 506 779, 493 780, 480 782 C 467 785, 454 788, 442 792 C 430 796, 418 801, 406 808 C 395 814, 384 821, 374 830 C 364 838, 354 847, 345 856 C 336 865, 327 875, 318 886 C 310 896, 302 907, 294 917 C 286 928, 279 939, 271 950 C 264 961, 256 972, 249 984 C 242 995, 235 1006, 229 1018 C 222 1029, 215 1041, 209 1053 C 203 1064, 197 1076, 192 1088 C 186 1101, 181 1113, 176 1125 C 171 1138, 167 1150, 163 1163 C 159 1175, 155 1188, 152 1201 C 149 1214, 146 1227, 144 1240 C 142 1253, 141 1266, 141 1279 C 141 1292, 142 1306, 144 1318 C 146 1331, 149 1344, 153 1355 C 158 1367, 164 1379, 171 1388 C 178 1397, 187 1406, 197 1411 C 207 1416, 218 1420, 230 1421 C 241 1422, 254 1420, 266 1417 C 278 1415, 291 1410, 303 1406 C 315 1401, 327 1395, 339 1389 C 351 1384, 363 1377, 375 1371 C 386 1364, 398 1358, 409 1350 C 420 1343, 431 1336, 442 1328 C 453 1320, 463 1312, 474 1304 C 484 1296, 495 1287, 505 1279 C 516 1271, 527 1263, 538 1256 C 548 1248, 560 1241, 571 1234 C 582 1227, 594 1221, 606 1214 C 617 1208, 629 1202, 641 1196 C 653 1191, 665 1185, 678 1180 C 690 1175, 702 1170, 715 1165 C 727 1161, 740 1156, 753 1153 C 765 1149, 778 1146, 791 1144 C 804 1142, 817 1141, 829 1142 C 841 1142, 854 1145, 865 1149 C 876 1153, 887 1160, 896 1168 C 905 1175, 914 1185, 920 1196 C 926 1206, 931 1218, 933 1230 C 936 1242, 937 1255, 936 1267 C 935 1280, 932 1293, 928 1305 C 925 1317, 919 1329, 913 1341 C 907 1352, 900 1363, 892 1374 C 885 1385, 876 1395, 867 1404 C 858 1414, 849 1423, 839 1432 C 829 1440, 818 1448, 807 1456 C 797 1464, 785 1471, 774 1478 C 763 1485, 751 1492, 740 1499 C 728 1506, 717 1512, 705 1519 C 694 1525, 682 1532, 671 1539 C 659 1546, 648 1552, 636 1559 C 625 1566, 614 1573, 603 1581 C 592 1588, 581 1596, 570 1604 C 560 1612, 549 1620, 539 1629 C 529 1638, 520 1647, 510 1656 C 501 1666, 492 1676, 483 1686 C 474 1696, 466 1706, 457 1716 C 449 1726, 441 1737, 433 1748 C 426 1759, 418 1770, 412 1781 C 406 1793, 400 1804, 396 1816 C 392 1828, 389 1841, 388 1853 C 387 1865, 389 1877, 392 1889 C 396 1900, 401 1911, 409 1920 C 416 1929, 426 1937, 435 1942 C 445 1948, 457 1951, 469 1952 C 480 1953, 492 1951, 504 1947 C 515 1944, 527 1938, 538 1932 C 550 1926, 561 1918, 572 1910 C 583 1903, 593 1895, 604 1888 C 615 1880, 626 1872, 637 1865 C 648 1857, 659 1850, 671 1843 C 682 1836, 693 1829, 704 1822 C 716 1815, 727 1808, 738 1800 C 750 1793, 761 1786, 772 1779 C 783 1772, 795 1765, 806 1758 C 817 1751, 828 1744, 840 1737 C 851 1730, 863 1723, 875 1717 C 887 1711, 899 1705, 911 1701 C 923 1696, 935 1692, 947 1690 C 960 1688, 972 1687, 984 1688 C 996 1690, 1007 1694, 1018 1699 C 1028 1705, 1038 1713, 1047 1722 C 1055 1731, 1063 1742, 1071 1752 C 1078 1763, 1085 1775, 1091 1786 C 1097 1798, 1103 1810, 1109 1822 C 1114 1834, 1120 1846, 1124 1859 C 1129 1871, 1134 1884, 1138 1896 C 1143 1909, 1147 1921, 1151 1934 C 1155 1947, 1160 1963, 1164 1972 C 1167 1981, 1169 1987, 1170 1990',
]

// On mobile the first performer stands on top of the first card and the second sits between the first
// two cards (order-*), pulled into them with negative margins so
// they overlap the cards above and below; on desktop everything is placed absolutely.
// Cards slide in from the side and the performers from below, every time you scroll to them.
// Each card watches itself, so a card only plays once a third of it is on screen.
const reveals = cards.map(() => useReveal({ threshold: 0.33, repeat: true }))
// Each performer watches itself too, so it only resets once it has left the screen completely
// (it used to follow the card above it, and vanished while still in view).
const top = useReveal({ threshold: 0.2, repeat: true })
const witt = useReveal({ threshold: 0.2, repeat: true })
const bottom = useReveal({ threshold: 0.2, repeat: true })
</script>

<template>
  <DesignStage :height="1980" bleed class="bg-night">
    <RibbonPath :paths="ribbon" :height="1980" />

    <article
      v-for="(c, i) in cards"
      :key="c.title.join(' ')"
      class="relative rounded-2xl bg-grape p-6 text-frost shadow-[0_16px_36px_rgb(8_0_12/0.55),0_4px_10px_rgb(8_0_12/0.35)] desk:absolute desk:rounded-[calc(var(--spacing)*16)] desk:p-0 desk:shadow-[0_calc(var(--spacing)*22)_calc(var(--spacing)*50)_rgb(8_0_12/0.55),0_calc(var(--spacing)*5)_calc(var(--spacing)*12)_rgb(8_0_12/0.35)]"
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

    <!-- performers: the outer box stays put and is what is watched, the box inside it slides
         in, and the photo floats gently -->
    <div
      :ref="top.target"
      class="relative z-10 order-0 -mb-24 mr-3 w-2/5 self-end desk:absolute desk:top-130 desk:left-668 desk:my-0 desk:mr-0 desk:w-244"
    >
      <div :class="top.reveal('translate-y-[40%]', 'delay-300')">
        <img
          class="w-full motion-safe:animate-float [--float-x:2%] [--float-y:-2.5%] [--float-rot:1deg] [--float-time:7s]"
          src="/images/ff-experiment.webp"
          alt="Performer in a lace dress, oversized jacket and blue bucket hat"
          width="321"
          height="625"
          loading="lazy"
        >
      </div>
    </div>
    <div
      :ref="bottom.target"
      class="relative z-10 order-2 -mt-10 -mb-30 mr-3 w-2/5 self-end desk:absolute desk:top-1390 desk:left-622 desk:my-0 desk:mr-0 desk:w-252"
    >
      <div :class="bottom.reveal('translate-y-[40%]', 'delay-300')">
        <img
          class="w-full motion-safe:animate-float [--float-x:-2%] [--float-y:-3%] [--float-rot:-1deg] [--float-time:6s] [--float-delay:-3s]"
          src="/images/ff-xillan.webp"
          alt="Dancer reaching up with both hands, seen from above"
          width="336"
          height="659"
          loading="lazy"
        >
      </div>
    </div>
    <!-- phones only: WITT kicking in above the third card, on the left -->
    <div :ref="witt.target" class="relative z-10 order-4 -mt-10 -mb-14 ml-1 w-3/5 self-start desk:hidden">
      <div :class="witt.reveal('translate-y-[40%]', 'delay-300')">
        <img
          class="w-full motion-safe:animate-float [--float-x:1.5%] [--float-y:-2%] [--float-rot:1deg] [--float-time:6.5s] [--float-delay:-1.5s]"
          src="/images/wl-witt.webp"
          srcset="/images/wl-witt.webp 719w, /images/wl-witt@2x.webp 1438w"
          sizes="60vw"
          alt="WITT dancer in a white shirt, beige trousers and big black boots, kicking one leg out"
          width="719"
          height="709"
          loading="lazy"
        >
      </div>
    </div>
  </DesignStage>
</template>
