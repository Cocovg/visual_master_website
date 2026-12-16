<script setup lang="ts">
// "Top" button in the corner, in the same style as the arrow links (uppercase Inter + the
// rounded arrow, nudging on hover). It slides in once you've scrolled down a screen.
// On phones it is a "Contact" button instead, except on the contact page itself.
const visible = ref(false)
const route = useRoute()
const onContact = computed(() => route.path.replace(/\/$/, '') === '/contact')
let frame = 0

function update() {
  frame = 0
  visible.value = window.scrollY > window.innerHeight * 0.8
}

function onScroll() {
  if (!frame) frame = requestAnimationFrame(update)
}

function toTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}

onMounted(() => {
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  if (frame) cancelAnimationFrame(frame)
})
</script>

<template>
  <!-- phones: to the contact page -->
  <NuxtLink
    v-if="!onContact"
    to="/contact"
    class="desk:hidden group fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full border-2 border-frost bg-night/85 px-4 py-2.5 font-display text-sm leading-none font-extrabold tracking-[0.03em] text-frost uppercase shadow-[0_8px_24px_rgb(31_3_37/0.35)] backdrop-blur-sm transition-[translate,opacity,background-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-frost hover:text-night focus-visible:bg-frost focus-visible:text-night focus-visible:outline-none desk:right-8 desk:bottom-8 desk:px-5 desk:py-3 desk:text-base"
    :class="visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-[150%] opacity-0'"
    :tabindex="visible ? 0 : -1"
    :aria-hidden="!visible"
  >
    <span>Contact</span>
    <svg
      class="h-[0.9em] w-[1.2em] flex-none transition-transform duration-200 ease-out group-hover:translate-x-[3px] group-focus-visible:translate-x-[3px]"
      viewBox="0 0 40 30"
      aria-hidden="true"
    >
      <path d="M3 15h31M22 4l12 11-12 11" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </NuxtLink>

  <!-- desktop, and phones on the contact page: back to the top -->
  <button
    type="button"
    class="group fixed right-4 bottom-4 z-50 inline-flex items-center gap-2 rounded-full border-2 border-frost bg-night/85 px-4 py-2.5 font-display text-sm leading-none font-extrabold tracking-[0.03em] text-frost uppercase shadow-[0_8px_24px_rgb(31_3_37/0.35)] backdrop-blur-sm transition-[translate,opacity,background-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-frost hover:text-night focus-visible:bg-frost focus-visible:text-night focus-visible:outline-none desk:right-8 desk:bottom-8 desk:px-5 desk:py-3 desk:text-base"
    :class="[visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-[150%] opacity-0', onContact ? '' : 'max-desk:hidden']"
    :tabindex="visible ? 0 : -1"
    :aria-hidden="!visible"
    aria-label="Back to top"
    @click="toTop"
  >
    <span>Top</span>
    <svg
      class="h-[1.2em] w-[0.9em] flex-none transition-transform duration-200 ease-out group-hover:-translate-y-[3px] group-focus-visible:-translate-y-[3px]"
      viewBox="0 0 30 40"
      aria-hidden="true"
    >
      <path d="M15 37V6M4 18L15 6l11 12" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </button>
</template>
