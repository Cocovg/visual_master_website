<script setup lang="ts">
// Page title, two text columns, three phone screens side by side and two more text columns.
// Coordinates are pixels of the 1100 x 1470 design.
// Side margins: title ink, text columns and the phone row all run from 138 to 962 (138 from each edge).
const title = useReveal({ threshold: 0.3, repeat: true })
const phones = useReveal({ threshold: 0.3, repeat: true })
const columns = useReveal({ threshold: 0.3, repeat: true })

// Filler content for the phone screens: a photo with a few app controls on top.
// `ui` picks the controls: AR viewer (close), branded viewer (camera + "More info"), recorder, or none.
// A screen with `video` plays a muted looping clip instead of a photo; `pauseAt` puts its pause
// button in a corner where the clip's own on-screen buttons aren't.
const screens = [
  { src: '/videos/hiigo.mp4', video: true, pauseAt: 'bottom-[3%] left-[6%]', alt: 'Phone screen: Hiigo video by Dutch Rose Media', width: 888, height: 1920, place: 'desk:left-138', ui: 'none', delay: 'delay-0' },
  { src: '/videos/pyro.mp4', video: true, pauseAt: 'top-[3%] right-[6%]', alt: 'Phone screen: Pyro social video by 4DR studios', width: 888, height: 1920, place: 'desk:left-421', ui: 'none', delay: 'delay-150' },
  { src: '/videos/clouseau.mp4', video: true, pauseAt: 'bottom-[3%] left-[6%]', alt: 'Phone screen: Clouseau Spark AR video', width: 384, height: 848, place: 'desk:left-704', ui: 'none', delay: 'delay-300' },
]

// Each video can be paused and played again with the round button on it (on desktop also by clicking the video).
// They always play without sound. People who ask for reduced motion get them paused from the start.
const videos: Record<number, HTMLVideoElement | null> = {}
const paused = ref<Record<number, boolean>>({})
function setVideo(i: number, el: unknown) {
  videos[i] = el as HTMLVideoElement | null
}

function toggleVideo(i: number) {
  const v = videos[i]
  if (!v) return
  if (v.paused) v.play().catch(() => {})
  else v.pause()
}

onMounted(() => {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  for (const v of Object.values(videos)) v?.pause()
})

// On phones the screens are small, so a video can be opened big in an overlay: with the
// enlarge button, or by tapping the video. Close it with the cross, by tapping outside it, or Escape.
const enlarged = ref<number | null>(null)
const closeButton = ref<HTMLButtonElement | null>(null)
function onVideoTap(i: number) {
  if (window.matchMedia('(max-width: 56.249rem)').matches) enlarged.value = i
  else toggleVideo(i)
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') enlarged.value = null
}
watch(enlarged, (i) => {
  document.documentElement.style.overflow = i === null ? '' : 'hidden'
  if (i === null) window.removeEventListener('keydown', onKey)
  else {
    window.addEventListener('keydown', onKey)
    nextTick(() => closeButton.value?.focus())
  }
})
onBeforeUnmount(() => {
  document.documentElement.style.overflow = ''
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <DesignStage
    id="introduction"
    :height="1470"
    class="bg-[radial-gradient(60%_18%_at_50%_0%,rgb(110_10_45/0.35),transparent),linear-gradient(180deg,#030005_0%,#0d0213_14%,#1a0322_30%,#1f0325_45%)]"
  >
    <div :ref="title.target" class="pointer-events-none absolute inset-x-0 top-0 h-[34%]" aria-hidden="true" />
    <h1
      class="font-display text-[clamp(2.75rem,13vw,5rem)] leading-[0.9] font-black text-frost uppercase desk:absolute desk:top-48 desk:left-135.75 desk:fs-[107.2] desk:whitespace-nowrap"
      :class="title.reveal('translate-y-[30%]')"
    >
      Think beyond
    </h1>

    <div
      v-for="i in [0, 1]"
      :key="`top-${i}`"
      class="copy font-display text-sm leading-[1.4] text-[#b4a9c4] desk:absolute desk:top-212 desk:w-391 desk:fs-[10.3] desk:leading-[1.26] desk:[--para-gap:calc(var(--spacing)*12)]"
      :class="[i ? 'desk:left-571' : 'desk:left-138', title.reveal('translate-y-[12%]', i ? 'delay-300' : 'delay-150')]"
    >
      <p>{{ loremIntroA }}</p>
      <p>{{ loremIntroB }}</p>
    </div>

    <!-- three phone screens side by side (filler content) -->
    <div :ref="phones.target" class="pointer-events-none absolute inset-x-0 top-[34%] h-[36%]" aria-hidden="true" />
    <div class="flex w-full justify-center gap-[3%] desk:contents">
      <figure
        v-for="(s, i) in screens"
        :key="s.src"
        class="relative m-0 aspect-[258/484] w-[31%] overflow-hidden bg-[#0b0410] shadow-[0_18px_40px_rgb(0_0_0/0.5)] desk:absolute desk:top-532 desk:w-258"
        :class="[s.place, phones.reveal('translate-y-[18%]', s.delay)]"
      >
        <!-- the screen, inside the dark phone edges -->
        <div class="absolute inset-y-0 inset-x-[5%] overflow-hidden">
          <template v-if="s.video">
            <video
              :ref="(el) => setVideo(i, el)"
              class="size-full cursor-pointer object-cover"
              :src="s.src"
              :aria-label="s.alt"
              :width="s.width"
              :height="s.height"
              autoplay
              muted
              loop
              playsinline
              preload="metadata"
              @click="onVideoTap(i)"
              @play="paused[i] = false"
              @pause="paused[i] = true"
            />
            <!-- pause/play, and on phones an enlarge button next to it -->
            <div class="absolute flex gap-1" :class="s.pauseAt">
              <button
                type="button"
                class="grid size-8 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-frost desk:size-30"
                :aria-label="paused[i] ? 'Play video' : 'Pause video'"
                :aria-pressed="!!paused[i]"
                @click="toggleVideo(i)"
              >
                <svg v-if="paused[i]" class="w-[45%] translate-x-[8%]" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" /></svg>
                <svg v-else class="w-[45%]" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4.5h4v15h-4zm7 0h4v15h-4z" fill="currentColor" /></svg>
              </button>
              <button
                type="button"
                class="grid size-8 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-frost desk:hidden"
                aria-label="Enlarge video"
                @click="enlarged = i"
              >
                <svg class="w-[48%]" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
              </button>
            </div>
          </template>
          <img v-else class="size-full object-cover" :src="s.src" :alt="s.alt" :width="s.width" :height="s.height" loading="lazy">

          <!-- AR viewer: hand icon and close button -->
          <template v-if="s.ui === 'viewer'">
            <svg class="absolute top-[3%] left-[6%] w-[11%] text-white/85" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5v-2a1.5 1.5 0 0 1 3 0V11m0-2a1.5 1.5 0 0 1 3 0v2m0 0a1.5 1.5 0 0 1 3 0v4c0 3.5-2.5 6-6 6h-1.5c-2 0-3.5-1-4.6-2.6L4.2 15a1.5 1.5 0 0 1 2.4-1.8L8 15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" /></svg>
            <span class="absolute top-[3.5%] right-[6%] grid aspect-square w-[8%] place-items-center rounded-full bg-white/90 text-[0.5rem] leading-none font-bold text-black desk:fs-[11]" aria-hidden="true">✕</span>
          </template>

          <!-- branded viewer: logo, camera and "More info" -->
          <template v-else-if="s.ui === 'brand'">
            <img class="absolute top-[3%] left-[5%] w-[14%] brightness-0 invert" src="/images/4dr-logo.svg" alt="" aria-hidden="true">
            <div class="absolute inset-x-[7%] bottom-[5%] flex items-center gap-[6%]" aria-hidden="true">
              <span class="grid aspect-square w-[18%] flex-none place-items-center rounded-full bg-[#6fd6d6]">
                <svg class="w-1/2 text-white" viewBox="0 0 24 24"><path d="M4 8h3l2-2.5h6L17 8h3v11H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" /><circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" stroke-width="2" /></svg>
              </span>
              <span class="flex h-[2.2em] flex-1 items-center justify-center rounded-full bg-[#4a06b8] font-display text-[0.5rem] font-bold tracking-[0.04em] text-white uppercase desk:fs-[9.5]">More info</span>
            </div>
          </template>

          <!-- recorder: toolbar, close button and record button -->
          <template v-else-if="s.ui === 'record'">
            <span class="absolute top-[3%] left-1/2 h-[6%] w-[26%] -translate-x-1/2 rounded-md bg-black/35" aria-hidden="true" />
            <span class="absolute top-[3%] right-[6%] text-[0.75rem] leading-none text-white desk:fs-[16]" aria-hidden="true">✕</span>
            <span class="absolute bottom-[5%] left-1/2 aspect-square w-[15%] -translate-x-1/2 rounded-full border-[3px] border-white bg-[#e11414]" aria-hidden="true" />
          </template>
        </div>
      </figure>
    </div>

    <div :ref="columns.target" class="pointer-events-none absolute inset-x-0 bottom-0 h-[24%]" aria-hidden="true" />
    <div
      v-for="i in [0, 1]"
      :key="`bottom-${i}`"
      class="copy font-display text-sm leading-[1.4] text-[#b4a9c4] desk:absolute desk:top-1133 desk:w-391 desk:fs-[10.3] desk:leading-[1.26] desk:[--para-gap:calc(var(--spacing)*12)]"
      :class="[i ? 'desk:left-571' : 'desk:left-138', columns.reveal('translate-y-[12%]', i ? 'delay-300' : 'delay-150')]"
    >
      <p>{{ loremIntroA }}</p>
      <p>{{ loremIntroB }}</p>
    </div>

    <!-- phones: the enlarged video -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition-opacity duration-300"
        leave-active-class="transition-opacity duration-200"
        enter-from-class="opacity-0"
        leave-to-class="opacity-0"
      >
        <div
          v-if="enlarged !== null"
          class="fixed inset-0 z-[60] grid place-items-center bg-black/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          :aria-label="screens[enlarged]!.alt"
          @click.self="enlarged = null"
        >
          <video
            class="max-h-[85svh] max-w-full rounded-2xl shadow-[0_18px_40px_rgb(0_0_0/0.5)]"
            :src="screens[enlarged]!.src"
            :width="screens[enlarged]!.width"
            :height="screens[enlarged]!.height"
            autoplay
            muted
            loop
            playsinline
          />
          <button
            ref="closeButton"
            type="button"
            class="absolute top-4 right-4 grid size-11 place-items-center rounded-full border-2 border-frost bg-night/85 text-frost focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-frost"
            aria-label="Close video"
            @click="enlarged = null"
          >
            <svg class="w-[45%]" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" /></svg>
          </button>
        </div>
      </Transition>
    </Teleport>
  </DesignStage>
</template>
