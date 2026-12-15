// Moves elements into place when their section scrolls into view.
//
//   const { target, reveal } = useReveal({ repeat: true })
//   <DesignStage ref="target"> ... <img :class="reveal('-translate-x-[120%]', 'delay-150')">
//
// `from` is the Tailwind classes for the start position (it also fades in from 0).
// Before hydration, without JavaScript, with reduced motion, or on phones, elements simply stay in place.
// Hiding happens instantly; only the move into place is animated.
//
// threshold: how much of the section must be on screen before it plays (default a quarter).
// repeat: play again every time you come back; otherwise it plays only the first time.
// resetBelow: with repeat, the elements reset once less than this much of the section is on
// screen (default 0: once it has left completely). Use more for a section that never fully
// leaves the screen, such as one just below the hero.
export function useReveal({ threshold = 0.25, repeat = false, resetBelow = 0 } = {}) {
  const target = ref<HTMLElement | { $el: HTMLElement } | null>(null)
  const armed = ref(false)
  const shown = ref(false)
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    const t = target.value
    const el = t instanceof HTMLElement ? t : t?.$el
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Below the desk breakpoint the page is one stacked column: there the choreography is
    // replaced by a simple fade-up per block (see plugins/appear.client.ts).
    if (!window.matchMedia('(min-width: 56.25rem)').matches) return
    armed.value = true
    observer = new IntersectionObserver(([entry]) => {
      if (!entry) return
      if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
        shown.value = true
        if (!repeat) observer?.disconnect()
      }
      else if (repeat && (!entry.isIntersecting || entry.intersectionRatio < resetBelow)) {
        shown.value = false
      }
    }, { threshold: [0, resetBelow, threshold] })
    // wait a frame so the start position is painted before the transition can run
    requestAnimationFrame(() => observer?.observe(el))
  })

  onBeforeUnmount(() => observer?.disconnect())

  function reveal(from: string, delay = '') {
    if (shown.value) return `transition-[translate,rotate,opacity] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${delay}`
    return armed.value ? `${from} opacity-0` : ''
  }

  // shown: the section is on screen; armed: the reveal is active (false before hydration and
  // with reduced motion), for effects that don't fit `reveal()`
  return { target, reveal, shown, armed }
}
