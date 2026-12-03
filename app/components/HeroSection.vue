<script setup lang="ts">
const nav = [
  { label: 'Fast & Fair', href: '#fast-fair' },
  { label: 'Without Limits', href: '#without-limits' },
  { label: 'Think Beyond', href: '#think-beyond' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]
</script>

<!-- Coordinates (desk:left-*, top-*, w-*) are pixels of the 1100 x 661 design. -->
<template>
  <DesignStage
    :height="661"
    class="bg-[#7d7598] bg-[radial-gradient(ellipse_40%_65%_at_50%_68%,#9a918f_0%,rgb(154_145_143/0)_75%)]"
  >
    <img
      class="order-5 w-full motion-safe:animate-slide-up drop-shadow-[0_20px_30px_rgb(43_13_62/0.3)] desk:absolute desk:-top-1 desk:left-461 desk:w-634"
      src="/images/anneke-hero.webp"
      alt="Anneke sitting on the floor"
      width="840"
      height="1014"
      fetchpriority="high"
    >

    <nav
      class="-order-1 flex flex-wrap justify-end gap-x-4 gap-y-1.5 desk:absolute desk:top-43 desk:right-50 desk:flex-col desk:items-end desk:gap-7"
      aria-label="Main"
    >
      <a
        v-for="item in nav"
        :key="item.href"
        :href="item.href"
        class="text-[11px] leading-[1.3] font-semibold text-frost uppercase no-underline hover:text-white desk:fs-15"
      >{{ item.label }}</a>
    </nav>

    <h1
      class="font-display text-[clamp(3rem,15vw,5rem)] leading-[0.78] font-black tracking-normal text-frost uppercase desk:absolute desk:top-98 desk:left-140 desk:fs-100"
    >
      <!-- per-line letter-spacing so both words match the design widths -->
      <span class="tracking-[0.106em]">Visual</span><br>Master
    </h1>

    <div class="copy text-[11px] leading-[1.45] text-[#cbc8d6] desk:absolute desk:top-280 desk:left-140 desk:w-385 desk:fs-[10.5] desk:leading-[1.24]">
      <p>{{ loremLarge }}</p>
    </div>

    <img class="w-36 desk:absolute desk:top-549 desk:left-140 desk:w-195" src="/images/4dr-logo.svg" alt="4DR studios" width="538" height="186">

    <a href="#get-inspired" class="hidden animate-bounce text-frost desk:absolute desk:top-605 desk:left-528 desk:block desk:w-44" aria-label="Scroll down">
      <svg class="h-auto w-full" viewBox="0 0 40 20" aria-hidden="true">
        <path d="M4 4l16 12L36 4" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </a>

    <a
      href="#contact"
      class="fixed right-4 bottom-4 z-10 grid h-10 place-items-center rounded-xl bg-pill px-5 text-[10px] font-semibold text-pill-text uppercase no-underline shadow-[0_4px_14px_rgb(43_13_62/0.25)] desk:absolute desk:top-597 desk:left-955 desk:h-41 desk:w-108 desk:rounded-12 desk:px-0 desk:fs-11"
    >Let's chat</a>
  </DesignStage>
</template>
