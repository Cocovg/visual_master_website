<script lang="ts">
// Every viewer of the same file shares one download and one parsed model.
const models = new Map<string, Promise<import('three').Object3D>>()
</script>

<script setup lang="ts">
// A 3D model (.glb) that turns on the spot as you scroll past it, like on a turntable.
// The model's feet sit on the bottom edge of the box and its height fills the box,
// so size and place the box like a photo of the model.
//
// angle: the angle it shows when it is in the middle of the screen, in degrees (0 = facing you)
// tilt:  how far the camera looks down on it, in degrees (negative looks up at it)
// sweep: how far it turns while it crosses the screen from bottom to top, in degrees;
//        negative turns the other way
// Three.js is only loaded in the browser, and only renders while the model is on screen.
// With reduced motion the model stands still at its angle.
// Visitors can also turn it themselves: swipe sideways on a touch screen (a full box width is one
// full turn), or focus it and use the arrow keys. Vertical swipes on phones still scroll the page.
// On desktop the mouse does not turn it.
const props = withDefaults(defineProps<{
  src: string
  label: string
  angle?: number
  tilt?: number
  sweep?: number
}>(), { angle: 0, tilt: 0, sweep: 240 })
// turn: how far it has turned from `angle`, in degrees, every time it is drawn
const emit = defineEmits<{ turn: [degrees: number] }>()

const host = ref<HTMLDivElement | null>(null)
const ready = ref(false)
let stop = () => {}

onMounted(async () => {
  const el = host.value
  if (!el) return
  let THREE: typeof import('three')
  let source: import('three').Object3D
  try {
    THREE = await import('three')
    if (!models.has(props.src)) {
      const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js')
      models.set(props.src, new GLTFLoader().loadAsync(props.src).then(g => g.scene))
    }
    source = await models.get(props.src)!
  }
  catch {
    models.delete(props.src) // let a later visit try again
    return
  }
  if (!host.value) return // left the page while loading

  // centre the model on its turning axis with its feet at y = 0
  const model = source.clone()
  const box = new THREE.Box3().setFromObject(model)
  const size = box.getSize(new THREE.Vector3())
  const centre = box.getCenter(new THREE.Vector3())
  model.position.set(-centre.x, -box.min.y, -centre.z)
  const turntable = new THREE.Group()
  turntable.add(model)
  const scene = new THREE.Scene()
  scene.add(turntable)

  // A sample of the model's points at every turn of the turntable, so the framing fits
  // whatever angle it turns to and wherever the camera looks from.
  model.updateMatrixWorld(true)
  const points: import('three').Vector3[] = []
  model.traverse((o) => {
    const mesh = o as import('three').Mesh
    const pos = mesh.isMesh ? mesh.geometry.getAttribute('position') : undefined
    if (!pos) return
    const step = Math.max(1, Math.floor(pos.count / 1500))
    for (let i = 0; i < pos.count; i += step) {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld)
      for (let k = 0; k < 12; k++) points.push(v.clone().applyAxisAngle(THREE.Object3D.DEFAULT_UP, (k * Math.PI) / 6))
    }
  })

  // The camera looks at the middle of the model from `tilt` degrees above (or below).
  // It is then zoomed and shifted so the feet sit on the bottom edge and the head
  // stays just inside the top, at every turn.
  const camera = new THREE.PerspectiveCamera(24, 1, 0.01, 100)
  const tilt = THREE.MathUtils.degToRad(props.tilt)
  const probe = new THREE.Vector3()
  function frame(width: number, height: number) {
    camera.aspect = width / height
    camera.zoom = 1
    camera.clearViewOffset()
    const half = THREE.MathUtils.degToRad(camera.fov / 2)
    const distance = (size.y * 0.6) / Math.tan(half) + Math.max(size.x, size.z)
    camera.position.set(0, size.y / 2 + Math.sin(tilt) * distance, Math.cos(tilt) * distance)
    camera.lookAt(0, size.y / 2, 0)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    let bottom = Infinity, top = -Infinity, side = 0
    for (const v of points) {
      probe.copy(v).project(camera)
      bottom = Math.min(bottom, probe.y)
      top = Math.max(top, probe.y)
      side = Math.max(side, Math.abs(probe.x))
    }
    camera.zoom = Math.min(1.95 / (top - bottom), 0.98 / side)
    camera.updateProjectionMatrix()
    const lift = -1 - bottom * camera.zoom // in screen units (-1 .. 1), positive moves it up
    camera.setViewOffset(width, height, 0, (lift * height) / 2, width, height)
  }

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.domElement.setAttribute('aria-hidden', 'true')
  renderer.domElement.className = 'absolute inset-0 size-full'
  el.appendChild(renderer.domElement)

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const start = THREE.MathUtils.degToRad(props.angle)
  const sweep = THREE.MathUtils.degToRad(props.sweep)
  let shown = start // the angle on screen, which eases towards the scroll angle
  let raf = 0
  let turned = 0 // how far the visitor has turned it by hand, in radians

  // the angle for the current scroll position: `angle` with the model in the middle of
  // the screen, turning by `sweep` from entering at the bottom to leaving at the top
  function target() {
    if (reduce) return start + turned
    const r = el!.getBoundingClientRect()
    const vh = window.innerHeight
    const t = (vh / 2 - (r.top + r.height / 2)) / (vh + r.height) // -0.5 .. 0.5 while on screen
    return start + turned + t * sweep
  }
  function draw() {
    turntable.rotation.y = shown
    renderer.render(scene, camera)
    emit('turn', THREE.MathUtils.radToDeg(shown - start))
  }
  // ease towards the scroll angle so the turn stays smooth between scroll events
  function tick() {
    raf = 0
    const goal = target()
    shown += (goal - shown) * 0.18
    if (Math.abs(goal - shown) < 0.0005) shown = goal
    draw()
    if (shown !== goal) raf = requestAnimationFrame(tick)
  }
  function onScroll() {
    if (!raf) raf = requestAnimationFrame(tick)
  }

  // turning it by hand
  const desk = window.matchMedia('(min-width: 56.25rem)')
  let dragFrom: { x: number, turned: number, id: number } | null = null
  function onDown(e: PointerEvent) {
    if (e.button !== 0) return
    if (e.pointerType === 'mouse' && desk.matches) return // not with the mouse on desktop
    dragFrom = { x: e.clientX, turned, id: e.pointerId }
    el!.setPointerCapture(e.pointerId)
    el!.dataset.dragging = ''
  }
  function onMove(e: PointerEvent) {
    if (!dragFrom || e.pointerId !== dragFrom.id) return
    turned = dragFrom.turned + ((e.clientX - dragFrom.x) / (el!.clientWidth || 1)) * Math.PI * 2
    if (reduce) shown = target()
    onScroll()
  }
  function onUp(e: PointerEvent) {
    if (!dragFrom || e.pointerId !== dragFrom.id) return
    dragFrom = null
    delete el!.dataset.dragging
  }
  function onKey(e: KeyboardEvent) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    turned += THREE.MathUtils.degToRad(e.key === 'ArrowRight' ? 20 : -20)
    if (reduce) shown = target()
    onScroll()
  }
  el.addEventListener('pointerdown', onDown)
  el.addEventListener('pointermove', onMove)
  el.addEventListener('pointerup', onUp)
  el.addEventListener('pointercancel', onUp)
  el.addEventListener('keydown', onKey)
  function play() {
    shown = target()
    draw()
    window.addEventListener('scroll', onScroll, { passive: true })
  }
  function pause() {
    window.removeEventListener('scroll', onScroll)
    cancelAnimationFrame(raf)
    raf = 0
  }
  function resize() {
    const w = el!.clientWidth, h = el!.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    frame(w, h)
    draw()
  }

  const sizer = new ResizeObserver(resize)
  sizer.observe(el)
  const watcher = new IntersectionObserver(([entry]) => {
    if (entry?.isIntersecting) play()
    else pause()
  })
  watcher.observe(el)
  shown = target()
  resize()
  ready.value = true

  stop = () => {
    pause()
    el.removeEventListener('pointerdown', onDown)
    el.removeEventListener('pointermove', onMove)
    el.removeEventListener('pointerup', onUp)
    el.removeEventListener('pointercancel', onUp)
    el.removeEventListener('keydown', onKey)
    sizer.disconnect()
    watcher.disconnect()
    renderer.dispose()
    renderer.domElement.remove()
  }
})

onBeforeUnmount(() => stop())
</script>

<template>
  <div
    ref="host"
    role="img"
    :aria-label="`${label}. Swipe sideways or use the arrow keys to turn it.`"
    tabindex="0"
    class="relative cursor-grab touch-pan-y desk:cursor-auto transition-opacity duration-700 select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-frost data-dragging:cursor-grabbing"
    :class="ready ? 'opacity-100' : 'opacity-0'"
  />
</template>
