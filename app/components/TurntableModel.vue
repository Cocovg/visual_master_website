<script lang="ts">
// Every viewer of the same file shares one download and one parsed model.
const models = new Map<string, Promise<import('three').Object3D>>()
</script>

<script setup lang="ts">
// A 3D model (.glb) that turns slowly on the spot, like on a turntable.
// The model's feet sit on the bottom edge of the box and its height fills the box,
// so size and place the box like a photo of the model.
//
// angle: where it starts, in degrees (0 = facing the viewer)
// tilt:  how far the camera looks down on it, in degrees
// speed: turns per minute; negative turns the other way
// Three.js is only loaded in the browser, and only renders while the model is on screen.
// With reduced motion the model stands still at its starting angle.
const props = withDefaults(defineProps<{
  src: string
  label: string
  angle?: number
  tilt?: number
  speed?: number
}>(), { angle: 0, tilt: 0, speed: 3 })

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

  // frame the full height with a little room; the camera looks at the middle of the model
  const camera = new THREE.PerspectiveCamera(24, 1, 0.01, 100)
  const tilt = THREE.MathUtils.degToRad(props.tilt)
  function frame(aspect: number) {
    camera.aspect = aspect
    const half = THREE.MathUtils.degToRad(camera.fov / 2)
    const distance = (size.y * 0.52) / Math.tan(half) + Math.max(size.x, size.z) / 2
    camera.position.set(0, size.y / 2 + Math.sin(tilt) * distance, Math.cos(tilt) * distance)
    camera.lookAt(0, size.y / 2, 0)
    camera.updateProjectionMatrix()
  }

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.domElement.setAttribute('aria-hidden', 'true')
  renderer.domElement.className = 'absolute inset-0 size-full'
  el.appendChild(renderer.domElement)

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const start = THREE.MathUtils.degToRad(props.angle)
  const perMs = (props.speed * Math.PI * 2) / 60000
  let elapsed = 0
  let last = 0
  let raf = 0
  let visible = false

  function draw() {
    turntable.rotation.y = start + elapsed * perMs
    renderer.render(scene, camera)
  }
  function loop(now: number) {
    if (last) elapsed += Math.min(now - last, 100) // don't jump after a pause
    last = now
    draw()
    raf = requestAnimationFrame(loop)
  }
  function play() {
    if (reduce || raf) return
    last = 0
    raf = requestAnimationFrame(loop)
  }
  function pause() {
    cancelAnimationFrame(raf)
    raf = 0
  }
  function resize() {
    const w = el!.clientWidth, h = el!.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    frame(w / h)
    draw()
  }

  const sizer = new ResizeObserver(resize)
  sizer.observe(el)
  const watcher = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting
    if (visible) play()
    else pause()
  })
  watcher.observe(el)
  resize()
  ready.value = true

  stop = () => {
    pause()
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
    :aria-label="label"
    class="relative transition-opacity duration-700"
    :class="ready ? 'opacity-100' : 'opacity-0'"
  />
</template>
