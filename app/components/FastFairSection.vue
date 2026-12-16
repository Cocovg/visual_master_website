<script setup lang="ts">
// The ribbon starts as the "More results" button and loops out to the right.
const ribbon = [
  'M 160 655 L 700 655 C 790 655, 840 560, 885 548 C 930 538, 905 605, 835 662 C 765 718, 772 745, 845 712 C 945 668, 1040 580, 1110 505 L 1500 160',
]

// "The Edit" reveal: when the section scrolls into view the photo first opens as a small
// window right beside the title, holds for a beat, then expands to fill the whole section while
// it settles from a slight zoom. It closes again once the section has left the screen.
const { target: section, shown, armed } = useReveal({ threshold: 0.35, repeat: true })
</script>

<!-- Coordinates are pixels of the 1100 x 784 design. -->
<template>
  <DesignStage id="fast-fair" ref="section" :height="784" class="bg-night text-white">
    <div
      class="ff-photo absolute inset-0 -z-10 overflow-hidden"
      :class="{ 'ff-armed': armed, 'ff-open': shown }"
      aria-hidden="true"
    >
      <img
        class="ff-photo-img absolute inset-0 size-full object-cover opacity-45 desk:inset-auto desk:top-0 desk:left-3 desk:h-auto desk:w-1232 desk:opacity-90"
        src="/images/pyro-hologram.webp"
        alt=""
        width="1440"
        height="994"
        loading="lazy"
      >
      <!-- purple wash over the photo, darkest at the edges; the top and bottom fade fully into the
           same purple the sections above and below end in, so there is no visible seam -->
      <div
        class="absolute inset-0 bg-[linear-gradient(90deg,rgb(31_3_37/0.7)_0%,rgb(31_3_37/0.1)_30%,rgb(31_3_37/0.15)_70%,rgb(31_3_37/0.6)_100%),linear-gradient(180deg,rgb(31_3_37)_0%,rgb(31_3_37/0.5)_8%,transparent_22%,transparent_80%,rgb(31_3_37/0.6)_92%,rgb(31_3_37)_100%)]"
      />
    </div>

    <div class="ff-frame hidden desk:absolute desk:top-128 desk:left-47 desk:block desk:h-569 desk:w-1000 desk:border-[max(1px,calc(var(--spacing)*1.5))] desk:border-[rgb(225_220_240/0.7)]" aria-hidden="true" />

    <RibbonPath :paths="ribbon" :height="784" />

    <h2
      class="relative isolate self-start font-display text-[clamp(3rem,15vw,5rem)] leading-[0.86] font-black tracking-[0.02em] text-frost uppercase desk:absolute desk:top-192 desk:left-136 desk:fs-76"
    >
      <!-- both words are spaced out to the same width, as in the design -->
      <span class="tracking-[0.108em]">Fast</span><br><span class="tracking-[0.226em]">Fair</span>
      <!-- big Inter ampersand straddling both lines, tucked behind the T and R; the mobile
           em values are the desktop design px divided by the & size (162), so it scales with the title -->
      <span class="absolute top-[-0.0987em] left-[1.0614em] -z-[5] font-display text-[2.132em] leading-none font-bold tracking-normal text-amp desk:-top-16 desk:left-172 desk:fs-162" aria-label="and">&amp;</span>
    </h2>

    <div class="copy text-[11px] leading-[1.42] text-[#ddd3e6] desk:absolute desk:top-340 desk:left-136 desk:w-384 desk:fs-[11] desk:leading-[1.19] desk:[--para-gap:calc(var(--spacing)*13)]">
      <p>{{ loremXL }}</p>
      <p>{{ loremXL }}</p>
    </div>

    <ArrowLink
      class="z-10 h-12 gap-4 self-start justify-between rounded-full bg-ribbon pr-4 pl-5 text-base text-ink desk:absolute desk:top-632 desk:left-122 desk:h-46 desk:w-297 desk:pr-6 desk:pl-18 desk:fs-[19.5] [&_svg]:h-[1.7em] [&_svg]:w-[2.3em]"
      to="/fast-fair"
      label="More results"
      :slide="65"
    />
  </DesignStage>
</template>

<style scoped>
/* closed: nothing of the photo shows; open: window → hold → full bleed */
.ff-armed {
  clip-path: inset(35.7% 43.6% 64.3% 56.4%);
}
.ff-armed .ff-photo-img {
  scale: 1.25;
}
.ff-armed.ff-open {
  animation: ff-open 1.4s cubic-bezier(0.7, 0, 0.2, 1) both;
}
.ff-armed.ff-open .ff-photo-img {
  animation: ff-settle 1.8s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes ff-open {
  0%   { clip-path: inset(35.7% 43.6% 64.3% 56.4%); }
  30%  { clip-path: inset(15.3% 25.5% 43.9% 38.2%); }
  50%  { clip-path: inset(15.3% 25.5% 43.9% 38.2%); }
  100% { clip-path: inset(0 0 0 0); }
}
@keyframes ff-settle {
  0%   { scale: 1.25; }
  100% { scale: 1; }
}
/* the white frame draws in once the photo has filled the section */
.ff-armed ~ .ff-frame {
  opacity: 0;
}
.ff-armed.ff-open ~ .ff-frame {
  opacity: 1;
  transition: opacity 0.6s ease 1.1s;
}
</style>
