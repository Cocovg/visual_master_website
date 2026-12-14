<script setup lang="ts">
// Header photo of a sub page (Fast & Fair, Without Limits) with the site menu on top.
// Coordinates are pixels of the 1100 x 435 design.
// `position`: which part of the photo stays in view (CSS object-position), default the centre.
// `dim`: how dark a layer over the photo, 0 (none, default) to 1 (black).
withDefaults(defineProps<{ src: string, alt: string, position?: string, dim?: number }>(), {
  position: 'center',
  dim: 0,
})

const nav = [
  { label: 'Introduction', href: '/' },
  { label: 'Fast & Fair', href: '/fast-fair' },
  { label: 'Without Limits', href: '/without-limits' },
  { label: 'Think Beyond', href: '/think-beyond' },
  { label: 'Process', href: '/process' },
  { label: 'Contact', href: '/contact' },
]
// the menu item being pointed at (or focused), for the glide wave (see glide-item in main.css)
const current = ref<number | null>(null)
</script>

<template>
  <DesignStage :height="435" class="bg-black">
    <!-- the photo eases in from slightly zoomed when the page opens -->
    <img
      class="absolute inset-0 -z-10 size-full object-cover motion-safe:animate-zoom-in"
      :src="src"
      :alt="alt"
      :style="{ objectPosition: position }"
      width="1440"
      height="568"
      fetchpriority="high"
    >
    <div v-if="dim" class="absolute inset-0 -z-10 bg-black" :style="{ opacity: dim }" aria-hidden="true" />
    <!-- keeps the menu readable over bright photos -->
    <div class="absolute inset-0 -z-10 bg-[linear-gradient(270deg,rgb(0_0_0/0.35)_0%,transparent_35%)]" aria-hidden="true" />

    <nav
      class="flex flex-wrap justify-end gap-x-4 gap-y-1.5 desk:absolute desk:top-44 desk:right-51 desk:flex-col desk:items-end desk:gap-8"
      aria-label="Main"
      :data-active="current === null ? undefined : ''"
      @pointerleave="current = null"
      @focusout="current = null"
    >
      <NuxtLink
        v-for="(item, i) in nav"
        :key="item.label"
        :to="item.href"
        class="glide-item font-display text-[11px] leading-[1.3] font-bold text-white uppercase no-underline desk:fs-15 [&.router-link-exact-active]:text-frost"
        :style="{ '--i': i, '--d': current === null ? 0 : Math.abs(i - current) }"
        :data-current="current === i ? '' : undefined"
        @pointerenter="current = i"
        @focus="current = i"
      >{{ item.label }}</NuxtLink>
    </nav>

    <!-- keeps the stacked mobile layout tall enough to show the photo -->
    <div class="aspect-[1440/568] desk:hidden" aria-hidden="true" />
  </DesignStage>
</template>
