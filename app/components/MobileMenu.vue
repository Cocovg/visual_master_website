<script setup lang="ts">
// Phone and small-tablet navigation (hidden from the desk breakpoint up, where each page
// header shows its own menu).
//
// Just a Menu button floating in the top right corner (no bar, no logo), on its own dark,
// frosted pill so it stays readable over photos and text. It tucks away while you scroll
// down to read and comes back as soon as you scroll up; away from the top of the page it
// comes back as a round button with only the three lines.
// The Menu button opens a full-screen menu with large links, the current page in light blue,
// and the studio's phone and e-mail at the bottom.
const links = [
  { label: 'Introduction', href: '/' },
  { label: 'Fast & Fair', href: '/fast-fair' },
  { label: 'Without Limits', href: '/without-limits' },
  { label: 'Think Beyond', href: '/think-beyond' },
  { label: 'Process', href: '/process' },
  { label: 'Contact', href: '/contact' },
]

const route = useRoute()
const open = ref(false)
const hidden = ref(false)
// at the very top the button says "Menu"; further down it is just the three lines
const atTop = ref(true)
const button = ref<HTMLButtonElement | null>(null)

let lastY = 0
let frame = 0

function update() {
  frame = 0
  const y = window.scrollY
  atTop.value = y < 80
  // hide while scrolling down past the first screen, show again on the way up
  if (y > window.innerHeight * 0.6 && y > lastY + 4) hidden.value = true
  else if (y < lastY - 4 || y < 80) hidden.value = false
  lastY = y
}

function onScroll() {
  if (!frame) frame = requestAnimationFrame(update)
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) close()
}

function close() {
  open.value = false
  nextTick(() => button.value?.focus())
}

// keep the page underneath from scrolling while the menu is open
watch(open, (isOpen) => {
  document.documentElement.style.overflow = isOpen ? 'hidden' : ''
})

// close after following a link
watch(() => route.fullPath, () => {
  open.value = false
  hidden.value = false
})

onMounted(() => {
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
  if (frame) cancelAnimationFrame(frame)
})
</script>

<template>
  <div class="desk:hidden">
    <!-- the strip itself lets taps through; only the button catches them -->
    <header
      class="pointer-events-none fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-end px-5 transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      :class="hidden && !open ? '-translate-y-[150%]' : 'translate-y-0'"
    >
      <button
        ref="button"
        type="button"
        class="pointer-events-auto relative z-10 inline-flex h-11 min-w-11 items-center rounded-full border border-frost/50 bg-night/60 shadow-[0_4px_14px_rgb(8_0_12/0.3)] font-display text-sm font-bold tracking-[0.08em] text-frost uppercase backdrop-blur-sm transition-[padding,background-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:bg-frost active:text-night"
        :class="open || atTop ? 'pr-4 pl-5' : 'px-[11px]'"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        @click="open ? close() : (open = true)"
      >
        <!-- the word folds away smoothly (width, space and fade together) into a round button;
             it stays in the page, so screen readers still hear it -->
        <span
          class="block overflow-hidden whitespace-nowrap transition-[max-width,margin,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          :class="open || atTop ? 'mr-3 max-w-16 opacity-100' : 'mr-0 max-w-0 opacity-0'"
        >{{ open ? 'Close' : 'Menu' }}</span>
        <!-- three lines; when open the outer two cross into an X and the middle one fades out -->
        <span class="relative block h-3.5 w-5" aria-hidden="true">
          <span
            class="absolute inset-x-0 h-0.5 rounded bg-current transition-[top,rotate] duration-300"
            :class="open ? 'top-1.5 rotate-45' : 'top-0'"
          />
          <span
            class="absolute inset-x-0 top-1.5 h-0.5 rounded bg-current transition-[opacity,scale] duration-200"
            :class="open ? 'scale-x-0 opacity-0' : ''"
          />
          <span
            class="absolute inset-x-0 h-0.5 rounded bg-current transition-[top,rotate] duration-300"
            :class="open ? 'top-1.5 -rotate-45' : 'top-3'"
          />
        </span>
      </button>
    </header>

    <Transition
      enter-active-class="transition-opacity duration-300"
      leave-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <nav
        v-if="open"
        id="mobile-menu"
        class="fixed inset-0 z-30 flex flex-col overflow-y-auto bg-night px-6 pt-28 pb-10"
        aria-label="Main"
      >
        <ul class="flex flex-col gap-1">
          <li
            v-for="(l, i) in links"
            :key="l.href"
            class="menu-item"
            :style="{ '--i': i }"
          >
            <NuxtLink
              :to="l.href"
              class="block py-2 font-display text-[clamp(1.9rem,9vw,2.6rem)] leading-tight font-black text-white uppercase no-underline active:text-frost"
              :class="{ 'text-frost!': route.path === l.href }"
              :aria-current="route.path === l.href ? 'page' : undefined"
            >
              {{ l.label }}
            </NuxtLink>
          </li>
        </ul>

        <div class="menu-item mt-auto border-t border-frost/20 pt-6 font-body text-base leading-relaxed font-light text-[#b4a9c4]" :style="{ '--i': links.length }">
          <a href="tel:+31407820035" class="block text-frost no-underline">(+31)040 – 782 00 35</a>
          <a href="mailto:info@4drstudios.com" class="block text-frost no-underline">info@4drstudios.com</a>
        </div>
      </nav>
    </Transition>
  </div>
</template>

<style scoped>
/* the links rise in one after another when the menu opens */
@keyframes menu-in {
  from { opacity: 0; translate: 0 1rem; }
  to { opacity: 1; translate: 0 0; }
}
@media (prefers-reduced-motion: no-preference) {
  .menu-item {
    animation: menu-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) calc(0.08s + var(--i) * 0.05s) backwards;
  }
}
</style>
