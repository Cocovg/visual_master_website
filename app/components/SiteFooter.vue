<script setup lang="ts">
const links = [
  { label: 'Home', href: '#' },
  { label: 'Process', href: '#process' },
  { label: 'Fast & Fair', href: '#fast-fair' },
  { label: 'Contact', href: '#contact' },
  { label: 'Without Limits', href: '#without-limits' },
  { label: 'Think Beyond', href: '#think-beyond' },
]

const socials = [
  { label: 'Instagram', path: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm6-1.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z' },
  { label: 'YouTube', path: 'M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8ZM10 15V9l5.2 3Z' },
  { label: 'Facebook', path: 'M12 2a10 10 0 0 0-1.6 19.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.5 2.9h-2.3v7A10 10 0 0 0 12 2Z' },
  { label: 'LinkedIn', path: 'M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm2.5 6.5V18H9V9.5Zm1.2-4a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8ZM11 9.5V18h2.5v-4.3c0-1.2.4-2.2 1.7-2.2s1.3 1.1 1.3 2.3V18H19v-4.8c0-2.6-1-4-3.2-4a2.8 2.8 0 0 0-2.5 1.3V9.5Z' },
]
</script>

<template>
  <footer id="contact" class="footer">
    <div class="container footer__grid">
      <div class="footer__col">
        <img src="/images/4dr-logo.svg" alt="4DR studios" width="150" height="52" class="footer__logo">
        <address>
          Videolab<br>
          Torenallee 20<br>
          5617 BC Eindhoven<br>
          The Netherlands<br>
          <a href="tel:+31000000000">(+31)00 – 000 00 00</a><br>
          <a href="mailto:info@example.com">info@example.com</a>
        </address>
      </div>

      <div class="footer__col">
        <h3>Social media</h3>
        <ul class="footer__socials">
          <li v-for="s in socials" :key="s.label">
            <a href="#" :aria-label="s.label">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="s.path" fill="currentColor" fill-rule="evenodd" /></svg>
            </a>
          </li>
        </ul>
      </div>

      <nav class="footer__col footer__links" aria-label="Footer">
        <a v-for="l in links" :key="l.label" :href="l.href">{{ l.label }}</a>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--c-purple);
  color: var(--c-white);
  padding: 5rem 0;
  font-size: 0.75rem;
}

.footer__grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1.2fr;
}

.footer__col {
  padding: 0 2rem;
}

.footer__col + .footer__col {
  border-left: 1px solid rgb(255 255 255 / 0.35);
}

.footer__col:first-child { padding-left: 0; }

.footer__logo { width: 120px; height: auto; margin-bottom: 1.5rem; }

address {
  font-style: normal;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  line-height: 1.6;
}

address a { text-decoration: none; }

h3, .footer__links a {
  font-family: var(--font-display);
  font-weight: 800;
  font-stretch: 115%;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-size: 0.75rem;
  margin: 0 0 0.75rem;
}

.footer__socials {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  gap: 0.75rem;
}

.footer__socials svg { width: 1.25rem; height: 1.25rem; }
.footer__socials a:hover { color: var(--c-ribbon); }

.footer__links {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-content: start;
  gap: 0.6rem 2rem;
}

.footer__links a { text-decoration: none; margin: 0; }
.footer__links a:hover { color: var(--c-ribbon); }

@media (max-width: 760px) {
  .footer__grid { grid-template-columns: 1fr; gap: 2rem; }
  .footer__col { padding: 0; }
  .footer__col + .footer__col { border-left: 0; border-top: 1px solid rgb(255 255 255 / 0.35); padding-top: 2rem; }
}
</style>
