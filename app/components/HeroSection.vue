<script setup lang="ts">
const nav = [
  { label: 'Fast & Fair', href: '/fast-fair' },
  { label: 'Without Limits', href: '/without-limits' },
  { label: 'Think Beyond', href: '/think-beyond' },
  { label: 'Process', href: '/process' },
  { label: 'Contact', href: '/contact' },
]
// the menu item being pointed at (or focused), for the glide wave (see glide-item in main.css)
const current = ref<number | null>(null)

// The arrow scrolls to Get Inspired with its people and title centred on screen, rather than
// the section's top edge at the top (that cut the title off). Without JS it's a plain anchor link.
function toInspired(e: MouseEvent) {
  const section = document.getElementById('get-inspired')
  if (!section) return
  // resting positions (offsetTop ignores the slide-in transforms the photos have before they appear)
  const parts = [...section.querySelectorAll<HTMLElement>('img, h2')].map((el) => {
    const parentTop = (el.offsetParent ?? section).getBoundingClientRect().top
    return { top: parentTop + el.offsetTop, bottom: parentTop + el.offsetTop + el.offsetHeight }
  })
  if (!parts.length) return
  e.preventDefault()
  const top = Math.min(...parts.map(r => r.top))
  const bottom = Math.max(...parts.map(r => r.bottom))
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({
    top: window.scrollY + (top + bottom) / 2 - window.innerHeight / 2,
    behavior: reduce ? 'auto' : 'smooth',
  })
}
</script>

<!-- Coordinates (desk:left-*, top-*, w-*) are pixels of the 1100 x 661 design. -->
<template>
  <DesignStage
    :height="661"
    class="bg-[#7d7598] [&>.stage]:pt-28 [&>.stage]:pb-0 desk:[&>.stage]:p-0"
  >
    <!-- drifting, colour-shifting background (see hero-sky in main.css) -->
    <div class="hero-sky absolute inset-0 -z-10" aria-hidden="true" />

    <img
      class="order-5 w-full motion-safe:animate-slide-up drop-shadow-[0_20px_30px_rgb(43_13_62/0.3)] desk:absolute desk:top-95 desk:left-488 desk:w-611"
      src="/images/anneke-hero.webp"
      srcset="/images/anneke-hero.webp 872w, /images/anneke-hero@2x.webp 1726w"
      sizes="(min-width: 56.25rem) 56vw, 100vw"
      alt="Anneke sitting on the floor"
      width="872"
      height="828"
      fetchpriority="high"
    >

    <nav
      class="hidden desk:absolute desk:top-43 desk:right-50 desk:flex desk:flex-col desk:items-end desk:gap-7"
      aria-label="Main"
      :data-active="current === null ? undefined : ''"
      @pointerleave="current = null"
      @focusout="current = null"
    >
      <a
        v-for="(item, i) in nav"
        :key="item.href"
        :href="item.href"
        class="glide-item text-[11px] leading-[1.3] font-semibold text-frost uppercase no-underline desk:fs-15"
        :style="{ '--i': i, '--d': current === null ? 0 : Math.abs(i - current) }"
        :data-current="current === i ? '' : undefined"
        @pointerenter="current = i"
        @focus="current = i"
      >{{ item.label }}</a>
    </nav>

    <!-- phones: the 4DR logo above the title (on desktop it sits below the text) -->
    <img class="w-32 desk:hidden" src="/images/4dr-logo.svg" alt="4DR studios" width="538" height="186">

    <h1
      v-dither
      class="font-display text-[clamp(3rem,15vw,5rem)] leading-[0.78] font-black tracking-normal text-frost uppercase desk:absolute desk:top-98 desk:left-136 desk:fs-100"
    >
      <!-- per-line letter-spacing so both words match the design widths -->
      <span class="tracking-[0.106em]">Visual</span><br>Master
    </h1>

    <div class="copy text-[15px] leading-[1.6] text-[#e4e1ee] desk:absolute desk:top-280 desk:left-138 desk:w-385 desk:fs-[10.5] desk:leading-[1.24] desk:text-[#cbc8d6]">
      <p>{{ loremLarge }}</p>
    </div>

    <!-- desktop: the logo links to the 4DR Studios site, with a hover note (see StudioLogoLink) -->
    <StudioLogoLink class="hidden desk:absolute desk:block desk:top-549 desk:left-138 desk:w-195" />

    <a href="#get-inspired" @click="toInspired" class="hidden animate-bounce text-frost desk:absolute desk:top-605 desk:left-528 desk:block desk:w-44" aria-label="Scroll down">
      <svg class="h-auto w-full" viewBox="0 0 40 20" aria-hidden="true">
        <path d="M4 4l16 12L36 4" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </a>
  </DesignStage>
</template>
