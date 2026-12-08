// v-dither: a big title is revealed block by block in random order, like a dithering
// effect: each block first appears as a chunky pixel, then a moment later turns into the
// crisp letter behind it, so the letter shapes show early. It plays every time the title
// scrolls into view and resets once it has left the screen.
//
//   <h2 v-dither>Think beyond</h2>
//
// It works with an SVG filter on the element while it plays; when it is done the filter is
// removed, so the title is ordinary crisp text again. Without JavaScript, or with reduced
// motion, titles just show.

const DURATION = 1200 // ms
const BLOCK = 0.16 // size of the pixel blocks, as a share of the title's font size
const BAND = 0.22 // how long a block stays pixelated before it turns crisp (share of the run)
const RANDOM = 1 // 1 = blocks appear in fully random order, 0 = a straight left-to-right wipe
const TILE = 16 // the random pattern repeats every TILE blocks

const svgUrl = (body: string, w: number, h: number) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" shape-rendering="crispEdges">${body}</svg>`)}`

// a random pattern, one value per block: when that block appears
const NOISE_URL = svgUrl(
  Array.from({ length: TILE * TILE }, (_, i) => `<rect x="${i % TILE}" y="${Math.floor(i / TILE)}" width="1" height="1" fill-opacity="${Math.random().toFixed(3)}"/>`).join(''),
  TILE, TILE,
)
// left-to-right ramp, so the blocks scan across the title
const SWEEP_URL = svgUrl(
  '<defs><linearGradient id="g"><stop offset="0" stop-opacity="0"/><stop offset="1" stop-opacity="1"/></linearGradient></defs><rect width="1" height="1" fill="url(#g)"/>',
  1, 1,
)

const NS = 'http://www.w3.org/2000/svg'
const XLINK = 'http://www.w3.org/1999/xlink'
let defs: SVGDefsElement | null = null
let counter = 0

function make(tag: string, attrs: Record<string, string | number>, parent?: Element) {
  const el = document.createElementNS(NS, tag)
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v))
  if (attrs.href) el.setAttributeNS(XLINK, 'xlink:href', String(attrs.href))
  parent?.appendChild(el)
  return el
}

function getDefs() {
  if (!defs) {
    const svg = make('svg', { 'width': 0, 'height': 0, 'aria-hidden': 'true', 'style': 'position:absolute;width:0;height:0;overflow:hidden' })
    defs = make('defs', {}, svg) as SVGDefsElement
    document.body.appendChild(svg)
  }
  return defs
}

type State = { stop: () => void }
const states = new WeakMap<HTMLElement, State>()

function setup(el: HTMLElement): State {
  const id = `dither-${++counter}`
  const filter = make('filter', {
    'id': id, 'x': '-20%', 'y': '-30%', 'width': '140%', 'height': '160%',
    'primitiveUnits': 'userSpaceOnUse', 'color-interpolation-filters': 'sRGB',
  }, getDefs())
  // pixelate: sample one pixel per block, tile that grid over the title, grow each sample into a block
  const sample = make('feFlood', { x: 0, y: 0, width: 1, height: 1 }, filter)
  const cell = make('feComposite', { x: 0, y: 0, width: 1, height: 1 }, filter)
  make('feTile', { result: 'grid' }, filter)
  make('feComposite', { in: 'SourceGraphic', in2: 'grid', operator: 'in' }, filter)
  const grow = make('feMorphology', { operator: 'dilate', radius: 0, result: 'blocks' }, filter)
  // when each block appears: a random moment per block (mixed with left-to-right when RANDOM < 1)
  const noise = make('feImage', { href: NOISE_URL, x: 0, y: 0, width: TILE, height: TILE, preserveAspectRatio: 'none' }, filter)
  make('feTile', { result: 'noise' }, filter)
  const sweep = make('feImage', { href: SWEEP_URL, x: 0, y: 0, width: 1, height: 1, preserveAspectRatio: 'none', result: 'sweep' }, filter)
  make('feComposite', { in: 'noise', in2: 'sweep', operator: 'arithmetic', k2: RANDOM, k3: 1 - RANDOM, result: 'edge' }, filter)
  // blocks that have appeared (pixel or crisp), and blocks that have already turned crisp
  const reachedT = make('feComponentTransfer', { in: 'edge', result: 'reached' }, filter)
  const reached = make('feFuncA', { type: 'linear', slope: -60, intercept: 0 }, reachedT)
  const settledT = make('feComponentTransfer', { in: 'edge', result: 'settled' }, filter)
  const settled = make('feFuncA', { type: 'linear', slope: -60, intercept: 0 }, settledT)
  // crisp letters where settled, blocks in the strip between settled and reached
  make('feComposite', { in: 'SourceGraphic', in2: 'settled', operator: 'in', result: 'crisp' }, filter)
  make('feComposite', { in: 'blocks', in2: 'reached', operator: 'in', result: 'strip' }, filter)
  make('feComposite', { in: 'strip', in2: 'settled', operator: 'out', result: 'stripOnly' }, filter)
  make('feComposite', { in: 'crisp', in2: 'stripOnly', operator: 'over' }, filter)

  // `front` 0 .. 1 + BAND: how far the reveal has got
  function paint(front: number) {
    const font = parseFloat(getComputedStyle(el).fontSize) || 60
    const s = Math.max(2, Math.round(font * BLOCK))
    const half = Math.floor(s / 2)
    sample.setAttribute('x', String(half)); sample.setAttribute('y', String(half))
    cell.setAttribute('width', String(s)); cell.setAttribute('height', String(s))
    grow.setAttribute('radius', String(half))
    noise.setAttribute('width', String(TILE * s)); noise.setAttribute('height', String(TILE * s))
    reached.setAttribute('intercept', String(60 * front))
    settled.setAttribute('intercept', String(60 * (front - BAND)))
  }
  function sizeSweep() {
    const w = el.offsetWidth || 1, h = el.offsetHeight || 1
    sweep.setAttribute('x', String(-0.2 * w)); sweep.setAttribute('y', String(-0.3 * h))
    sweep.setAttribute('width', String(1.4 * w)); sweep.setAttribute('height', String(1.6 * h))
  }

  let raf = 0
  let done = 0
  let playing = false
  function finish() {
    cancelAnimationFrame(raf)
    clearTimeout(done)
    el.style.filter = '' // crisp text again
  }
  function hide() {
    cancelAnimationFrame(raf)
    clearTimeout(done)
    playing = false
    sizeSweep()
    paint(0)
    el.style.filter = `url(#${id})`
  }
  function play() {
    if (playing) return
    playing = true
    sizeSweep()
    el.style.filter = `url(#${id})`
    const t0 = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / DURATION)
      const eased = 1 - (1 - t) ** 1.6 // quick start, gentle finish
      paint(eased * (1.02 + BAND))
      if (t < 1) raf = requestAnimationFrame(step)
      else finish()
    }
    raf = requestAnimationFrame(step)
    // if frames are held back (a background tab), still end on crisp text
    done = window.setTimeout(finish, DURATION + 300)
  }

  hide()
  let wasHidden = true
  const io = new IntersectionObserver(([entry]) => {
    if (!entry) return
    if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
      if (wasHidden) { wasHidden = false; play() }
    }
    else if (!entry.isIntersecting) {
      wasHidden = true
      hide()
    }
  }, { threshold: [0, 0.5] })
  io.observe(el)

  return {
    stop() {
      cancelAnimationFrame(raf)
      clearTimeout(done)
      io.disconnect()
      el.style.filter = ''
      filter.remove()
    },
  }
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive<HTMLElement>('dither', {
    mounted(el) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      // wait a frame so the title has its final size
      requestAnimationFrame(() => states.set(el, setup(el)))
    },
    unmounted(el) {
      states.get(el)?.stop()
      states.delete(el)
    },
    getSSRProps: () => ({}),
  })
})
