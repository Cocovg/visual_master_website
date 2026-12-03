<script setup lang="ts">
const links = [
  { label: 'Home', href: '#' },
  { label: 'Fast & Fair', href: '#fast-fair' },
  { label: 'Without Limits', href: '#without-limits' },
  { label: 'Think Beyond', href: '#think-beyond' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { label: 'Instagram', path: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.3-3.6a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z' },
  { label: 'YouTube', path: 'M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8ZM10 15V9l5.2 3Z' },
  { label: 'Facebook', path: 'M12 2a10 10 0 0 0-1.6 19.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.5 2.9h-2.3v7A10 10 0 0 0 12 2Z' },
  { label: 'LinkedIn', path: 'M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm2.5 6.5V18H9V9.5Zm1.2-4a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8ZM11 9.5V18h2.5v-4.3c0-1.2.4-2.2 1.7-2.2s1.3 1.1 1.3 2.3V18H19v-4.8c0-2.6-1-4-3.2-4a2.8 2.8 0 0 0-2.5 1.3V9.5Z' },
]
</script>

<template>
  <footer id="contact" class="footer section">
    <div class="stage">
      <img class="abs footer__logo" style="--x: 11.6; --y: 24; --w: 14.4" src="/images/4dr-logo.svg" alt="4DR studios" width="538" height="186">

      <address class="abs footer__address" style="--x: 11.8; --y: 42; --w: 22">
        Videolab<br>
        Torenallee 20<br>
        5617 BC Eindhoven<br>
        The Netherlands<br>
        <a href="tel:+31407820035">(+31)040 – 782 00 35</a><br>
        <a href="mailto:info@4drstudios.com" class="footer__mail">info@4drstudios.com</a>
      </address>

      <span class="abs footer__divider" style="--x: 36.8; --y: 33.3" aria-hidden="true" />

      <div class="abs footer__social" style="--x: 40.8; --y: 37; --w: 18">
        <h3>Social media</h3>
        <ul>
          <li v-for="s in socials" :key="s.label">
            <a href="#" :aria-label="s.label">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="s.path" fill="currentColor" fill-rule="evenodd" /></svg>
            </a>
          </li>
        </ul>
      </div>

      <span class="abs footer__divider" style="--x: 62.3; --y: 33.3" aria-hidden="true" />

      <nav class="abs footer__links" style="--x: 66.1; --y: 37; --w: 26" aria-label="Footer">
        <a v-for="l in links" :key="l.label" :href="l.href">{{ l.label }}</a>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--c-purple);
  color: #f1ecfa;
}

.footer .stage { aspect-ratio: 1100 / 600; }

.footer__logo { height: auto; }

.footer__address {
  font-style: normal;
  font-size: max(10px, calc(12.5 * var(--u)));
  line-height: 1.45;
  text-transform: uppercase;
}

.footer__address a { text-decoration: none; }
.footer__mail { text-decoration: underline !important; }

.footer__divider {
  width: max(1px, calc(2 * var(--u)));
  height: 28.7%;
  background: rgb(255 255 255 / 0.3);
}

.footer h3,
.footer__links a {
  font-family: var(--font-body);
  font-weight: 600;
  font-size: max(10px, calc(13 * var(--u)));
  line-height: 1.2;
  text-transform: uppercase;
  margin: 0;
}

.footer__social ul {
  list-style: none;
  margin: calc(16 * var(--u)) 0 0;
  padding: 0;
  display: flex;
  gap: calc(12 * var(--u));
}

.footer__social svg {
  width: max(16px, calc(20 * var(--u)));
  height: max(16px, calc(20 * var(--u)));
}

.footer__links {
  display: grid;
  grid-template-rows: repeat(4, auto);
  grid-auto-flow: column;
  justify-content: start;
  column-gap: calc(45 * var(--u));
  row-gap: calc(18 * var(--u));
}

.footer__links a { text-decoration: none; }

.footer a:hover { color: var(--c-ribbon); }

@media (max-width: 899px) {
  .footer__logo { width: 9rem; }
  .footer__divider { width: 100%; height: 1px; }
  .footer__links { row-gap: 0.75rem; column-gap: 2rem; }
}
</style>
