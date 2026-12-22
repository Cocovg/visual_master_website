<script setup lang="ts">
const links = [
  { label: 'Introduction', href: '/' },
  { label: 'Fast & Fair', href: '/fast-fair' },
  { label: 'Without Limits', href: '/without-limits' },
  { label: 'Think Beyond', href: '/think-beyond' },
  { label: 'Process', href: '/process' },
  { label: 'Contact', href: '/contact' },
]

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/4drstudios/', path: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.3-3.6a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCk4utsHpNGlumdLMcZFFqKg', path: 'M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8ZM10 15V9l5.2 3Z' },
  { label: 'Facebook', href: 'https://www.facebook.com/4DRstudios/', path: 'M12 2a10 10 0 0 0-1.6 19.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.5 2.9h-2.3v7A10 10 0 0 0 12 2Z' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/4dr-studios/', path: 'M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm2.5 6.5V18H9V9.5Zm1.2-4a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8ZM11 9.5V18h2.5v-4.3c0-1.2.4-2.2 1.7-2.2s1.3 1.1 1.3 2.3V18H19v-4.8c0-2.6-1-4-3.2-4a2.8 2.8 0 0 0-2.5 1.3V9.5Z' },
]

const heading = 'font-body text-[13px] leading-[1.2] font-semibold uppercase desk:fs-16'
// address lines and page links share one text style, so their rows line up on desktop
const text = 'text-sm leading-[1.6] uppercase desk:fs-[15.5] desk:leading-[1.22]'
const divider = 'block h-px w-2/3 self-center bg-white/30 desk:self-auto desk:absolute desk:top-222 desk:h-149 desk:w-[max(1px,calc(var(--spacing)*2))]'
</script>

<!-- Coordinates are pixels of the 1100 x 600 design. -->
<template>
  <DesignStage id="contact" as="footer" :height="600" class="bg-grape text-[#fdf3ff] [&>.stage]:items-center [&>.stage]:pb-28 [&>.stage]:text-center desk:[&>.stage]:pb-0 desk:[&>.stage]:text-left">
    <!-- links to the 4DR Studios site, with a hover note on desktop (see StudioLogoLink) -->
    <StudioLogoLink class="block w-36 desk:absolute desk:top-144 desk:left-128 desk:w-158" />

    <!-- three parts: their headings share one line (top 222), their contents the next -->
    <div class="desk:absolute desk:top-222 desk:left-130 desk:w-260">
      <h3 :class="heading">Contact information</h3>
      <address :class="text" class="mt-3 not-italic desk:mt-16">
        Videolab<br>
        Torenallee 20<br>
        5617 BC Eindhoven<br>
        The Netherlands<br>
        <a href="tel:+31407820035" class="no-underline hover:text-frost">(+31)040 – 782 00 35</a><br>
        <a href="mailto:info@4drstudios.com" class="underline hover:text-ribbon">info@4drstudios.com</a>
      </address>
    </div>

    <span :class="divider" class="desk:left-405" aria-hidden="true" />

    <!-- centred between the two dividers -->
    <div class="flex flex-col items-center desk:absolute desk:top-222 desk:left-405 desk:w-280 desk:flex-col desk:items-center desk:text-center">
      <h3 :class="heading">Social media</h3>
      <ul class="mt-3 flex justify-center gap-2 desk:mt-16 desk:gap-12">
        <li v-for="s in socials" :key="s.label">
          <a :href="s.href" target="_blank" rel="noopener noreferrer" :aria-label="`4DR Studios on ${s.label} (opens in a new tab)`" class="grid size-11 place-items-center hover:text-ribbon desk:block desk:size-auto">
            <svg class="size-5 desk:size-[max(16px,calc(var(--spacing)*20))]" viewBox="0 0 24 24" aria-hidden="true">
              <path :d="s.path" fill="currentColor" fill-rule="evenodd" />
            </svg>
          </a>
        </li>
      </ul>
    </div>

    <span :class="divider" class="desk:left-685" aria-hidden="true" />

    <!-- three rows, each two address lines apart -->
    <nav class="desk:absolute desk:top-222 desk:left-727" aria-labelledby="footer-pages">
      <h3 id="footer-pages" :class="heading">Explore pages</h3>
      <div class="mt-1 grid grid-cols-2 justify-items-center gap-x-10 gap-y-1 desk:mt-16 desk:grid-flow-col desk:grid-cols-none desk:grid-rows-3 desk:justify-start desk:justify-items-start desk:gap-x-30 desk:gap-y-[calc(var(--spacing)*18.91)]">
        <NuxtLink v-for="l in links" :key="l.label" :to="l.href" :class="text" class="py-2.5 whitespace-nowrap no-underline hover:text-ribbon desk:py-0">{{ l.label }}</NuxtLink>
      </div>
    </nav>
  </DesignStage>
</template>
