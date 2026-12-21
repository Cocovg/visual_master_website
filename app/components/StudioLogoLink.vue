<!-- The 4DR logo as a link to the 4DR Studios site. On hover (or keyboard focus) it lifts with a
     warm golden glow, and on desktop a note rises in above it saying you'll leave this site.
     Size and position come from the class you give it. -->
<template>
  <a
    href="https://www.4drstudios.com/"
    class="group relative rounded-sm outline-offset-4"
    aria-label="4DR studios: go to 4drstudios.com (leaves this site)"
  >
    <img
      class="w-full transition-[translate,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:drop-shadow-[0_0_18px_rgb(240_178_70/0.55)] group-focus-visible:drop-shadow-[0_0_18px_rgb(240_178_70/0.55)] motion-safe:group-hover:-translate-y-[6%] motion-safe:group-focus-visible:-translate-y-[6%]"
      src="/images/4dr-logo.svg"
      alt=""
      width="538"
      height="186"
    >
    <span
      class="pointer-events-none absolute bottom-full left-0 mb-14 hidden items-center gap-6 rounded-full border border-frost/40 bg-night/70 px-14 py-7 font-display fs-11 font-bold tracking-[0.06em] whitespace-nowrap text-frost uppercase opacity-0 backdrop-blur-sm transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] desk:flex group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:translate-y-10 motion-safe:group-hover:translate-y-0 motion-safe:group-focus-visible:translate-y-0"
      aria-hidden="true"
    >
      You're leaving for 4drstudios.com
      <svg class="size-[1.1em]" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h7v7M13 3 4 12" /></svg>
    </span>
  </a>
</template>
