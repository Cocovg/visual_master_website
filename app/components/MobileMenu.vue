<script setup lang="ts">
// Phone and small-tablet navigation (hidden from the desk breakpoint up, where each page
// header shows its own menu).
//
// A slim bar along the top with the 4DR logo and a Menu button. It tucks away while you
// scroll down to read and comes back as soon as you scroll up. Over the page header it is
// see-through; further down it gets a dark, frosted background so it stays readable.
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
const solid = ref(false)
const button = ref<HTMLButtonElement | null>(null)

let lastY = 0
let frame = 0

function update() {
  frame = 0
  const y = window.scrollY
  solid.value = y > 40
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
    <header
      class="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between px-5 transition-[translate,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      :class="[
        hidden && !open ? '-translate-y-full' : 'translate-y-0',
        solid && !open ? 'bg-night/85 shadow-[0_6px_20px_rgb(8_0_12/0.35)] backdrop-blur-md' : 'bg-transparent',
      ]"
    >
      <NuxtLink to="/" class="block w-24" aria-label="Visual Master, home">
        <img class="w-full" src="/images/4dr-logo.svg" alt="" width="538" height="186">
      </NuxtLink>

      <button
        ref="button"
        type="button"
        class="relative z-10 inline-flex h-11 items-center gap-3 rounded-full border border-frost/50 bg-night/40 pr-4 pl-5 font-display text-sm font-bold tracking-[0.08em] text-frost uppercase backdrop-blur-sm transition-colors active:bg-frost active:text-night"
        :aria-expanded="open"
        aria-controls="mobile-menu"
        @click="open ? close() : (open = true)"
      >
        {{ open ? 'Close' : 'Menu' }}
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
