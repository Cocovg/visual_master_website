// Moves elements into place the first time their section scrolls into view.
//
//   const { target, reveal } = useReveal()
//   <DesignStage ref="target"> ... <img :class="reveal('-translate-x-[120%]', 'delay-150')">
//
// `from` is the Tailwind classes for the start position (it also fades in from 0).
// Before hydration, without JavaScript, or with reduced motion, elements simply stay in place.
// Hiding happens instantly; only the move into place is animated.
export function useReveal(threshold = 0.25) {
  const target = ref<HTMLElement | { $el: HTMLElement } | null>(null)
  const armed = ref(false)
  const shown = ref(false)
  let observer: IntersectionObserver | undefined

  onMounted(() => {
    const t = target.value
    const el = t instanceof HTMLElement ? t : t?.$el
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    armed.value = true
    observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        shown.value = true
        observer?.disconnect()
      }
    }, { threshold })
    // wait a frame so the start position is painted before the transition can run
    requestAnimationFrame(() => observer?.observe(el))
  })

  onBeforeUnmount(() => observer?.disconnect())

  function reveal(from: string, delay = '') {
    if (shown.value) return `transition-[translate,rotate,opacity] duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${delay}`
    return armed.value ? `${from} opacity-0` : ''
  }

  return { target, reveal }
}
