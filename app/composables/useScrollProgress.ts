// Scroll position through an element as a number from 0 to 1, updated every frame you scroll.
//
//   const { target, progress } = useScrollProgress(1, 0.2)
//   <DesignStage ref="target"> ...
//
// 0 when the element's top is at `start` (fraction of the screen height from the top),
// 1 when its top has reached `end`. With the defaults it runs from "top edge just enters
// at the bottom of the screen" to "top edge is 20% from the top".
// Stays at 1 (everything in place) before hydration, without JavaScript and with reduced motion.
export function useScrollProgress(start = 1, end = 0.2) {
  const target = ref<HTMLElement | { $el: HTMLElement } | null>(null)
  const progress = ref(1)
  let frame = 0

  function update() {
    frame = 0
    const t = target.value
    const el = t instanceof HTMLElement ? t : t?.$el
    if (!el) return
    const vh = window.innerHeight
    const top = el.getBoundingClientRect().top
    const p = (vh * start - top) / (vh * (start - end))
    progress.value = Math.min(1, Math.max(0, p))
  }

  function onScroll() {
    if (!frame) frame = requestAnimationFrame(update)
  }

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
    if (frame) cancelAnimationFrame(frame)
  })

  return { target, progress }
}
