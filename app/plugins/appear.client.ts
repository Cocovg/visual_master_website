// Phones and small tablets: every block of the stacked page fades up a little as it scrolls
// into view, once. One calm, consistent movement instead of the desktop choreography
// (useReveal stands down below the desk breakpoint). The page header is left alone (it has
// its own entrance), and nothing moves with reduced motion.
export default defineNuxtPlugin((nuxtApp) => {
  const mobile = window.matchMedia('(max-width: 56.249rem)')
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')

  let observer: IntersectionObserver | undefined

  function setup() {
    observer?.disconnect()
    if (!mobile.matches || reduce.matches) return

    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.setAttribute('data-shown', '')
        observer?.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -8% 0px' })

    const stages = [...document.querySelectorAll('main .stage, footer .stage')]
    // skip the page header (the first stage on the page)
    for (const stage of stages.slice(1)) {
      for (const child of stage.children) {
        const el = child as HTMLElement
        // skip helpers that are not content: scroll triggers, the ribbon, hidden bits
        if (el.getAttribute('aria-hidden') === 'true' || el.offsetParent === null) continue
        if (getComputedStyle(el).position === 'absolute') continue
        // already shown (the footer stays between pages)
        if (el.hasAttribute('data-shown')) continue
        el.setAttribute('data-appear', '')
        observer.observe(el)
      }
    }
  }

  nuxtApp.hook('page:finish', () => requestAnimationFrame(setup))
  nuxtApp.hook('app:mounted', () => requestAnimationFrame(setup))
})
