<script setup lang="ts">
// Contact page body: title, the message form, a map of the studio with the address and
// contact details, a divider and a photo of the studio entrance.
// Coordinates are pixels of the 1100 x 1400 design.
//
// The map is a plain Google Maps embed (no API key needed).
//
// The form has no server yet: on send it checks the fields, then opens the visitor's own
// e-mail app with the message filled in, addressed to the studio.
const EMAIL = 'info@4drstudios.com'
const PHONE = '(+31)40 – 792 00 35'
const PHONE_HREF = 'tel:+31407920035'

const form = reactive({ name: '', email: '', phone: '', message: '' })
const sent = ref(false)

function send() {
  const subject = `Message from ${form.name} via the website`
  const body = `${form.message}\n\n${form.name}\n${form.email}\n${form.phone}`
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  sent.value = true
}

const fields = [
  { key: 'name', label: 'Name', type: 'text', autocomplete: 'name' },
  { key: 'email', label: 'E-mail address', type: 'email', autocomplete: 'email' },
  { key: 'phone', label: 'Phone number', type: 'tel', autocomplete: 'tel' },
] as const

const top = useReveal({ threshold: 0.25, repeat: true })
const bottom = useReveal({ threshold: 0.3, repeat: true })

// shared look of the fields: slim, barely tinted boxes with light text and the same corners as the map,
// in the calm style of the 4DR Studios site form (there: 5% grey on white; here: 6% white on the dark night)
// Google's map draws itself at the size it has when it loads and doesn't always follow when its
// box changes shape (square on phones, wide on desktop). So it reloads when the layout switches.
const mapKey = ref(0)
onMounted(() => {
  const desk = window.matchMedia('(min-width: 56.25rem)')
  const reload = () => { mapKey.value++ }
  desk.addEventListener('change', reload)
  onBeforeUnmount(() => desk.removeEventListener('change', reload))
})

const field = 'block w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2 font-body text-sm font-light text-frost placeholder:text-frost/45 outline-none transition-colors hover:border-white/20 focus:border-frost/60 focus:bg-white/[0.09] desk:rounded-[calc(var(--spacing)*10)] desk:px-15 desk:py-0 desk:fs-[12.5]'
</script>

<template>
  <DesignStage id="introduction" :height="1400" class="bg-night text-frost">
    <div :ref="top.target" class="pointer-events-none absolute inset-x-0 top-0 h-[50%]" aria-hidden="true" />

    <h1
      class="-ml-[0.03em] font-display text-[calc(100cqw/5.02)] leading-[0.9] font-black uppercase desk:absolute desk:top-44 desk:left-131 desk:ml-0 desk:fs-163"
      :class="top.reveal('translate-y-[30%]')"
    >
      <!-- on phones the word runs exactly as wide as the form below: the form width (100cqw)
           divided by the ink width of CONTACT (5.02em) -->
      Contact
    </h1>

    <!-- the form -->
    <form
      class="flex flex-col gap-4 desk:absolute desk:top-252 desk:left-137 desk:block desk:w-317"
      :class="top.reveal('translate-y-[8%]', 'delay-150')"
      @submit.prevent="send"
    >
      <h2 class="font-body text-sm leading-tight font-normal text-[#b4a9c4] desk:fs-[13] desk:whitespace-nowrap">Leave a message / make an appointment!</h2>

      <label v-for="f in fields" :key="f.key" class="block desk:mt-14 desk:h-34 desk:first-of-type:mt-26">
        <span class="sr-only">{{ f.label }} (required)</span>
        <input
          v-model="form[f.key]"
          :class="field"
          class="desk:h-full"
          :type="f.type"
          :name="f.key"
          :autocomplete="f.autocomplete"
          :placeholder="`${f.label}*`"
          required
        >
      </label>

      <label class="block desk:mt-14 desk:h-112">
        <span class="sr-only">Message (required)</span>
        <textarea
          v-model="form.message"
          :class="field"
          class="min-h-28 resize-none desk:h-full desk:min-h-0 desk:py-10"
          name="message"
          placeholder="Message*"
          required
        />
      </label>

      <div class="flex flex-wrap items-center gap-4 desk:mt-22">
        <button
          type="submit"
          class="h-9 w-32 rounded-xl bg-frost/90 font-body text-sm font-medium text-ink transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-frost desk:h-34 desk:w-125 desk:rounded-[calc(var(--spacing)*10)] desk:fs-[12.5]"
        >
          Send
        </button>
        <p v-if="sent" class="font-body text-xs font-light text-[#b4a9c4] desk:fs-[11]" role="status">
          Thanks! Your e-mail app should open with your message, ready to send.
        </p>
      </div>
    </form>

    <!-- map, address and contact details -->
    <div class="flex flex-col gap-5 desk:contents" :class="top.reveal('translate-y-[8%]', 'delay-300')">
      <div class="relative aspect-square w-full overflow-hidden rounded-xl bg-[#e6e6e6] opacity-85 desk:absolute desk:aspect-[353/251] desk:top-256 desk:left-610 desk:w-353 desk:rounded-[calc(var(--spacing)*10)]">
        <iframe
          :key="mapKey"
          class="absolute inset-0 size-full border-0 grayscale-[0.9]"
          title="Map: Videolab, Torenallee 20, Eindhoven"
          src="https://maps.google.com/maps?q=Videolab%2C%20Torenallee%2020%2C%205617%20BC%20Eindhoven&amp;z=16&amp;hl=en&amp;output=embed"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        />
      </div>

      <div class="grid grid-cols-2 gap-6 font-body text-sm leading-[1.4] font-light desk:absolute desk:top-529 desk:left-610 desk:w-353 desk:grid-cols-[calc(var(--spacing)*189)_1fr] desk:gap-0 desk:fs-[12.5]">
        <div>
          <h3 class="mb-2 font-medium text-[#b4a9c4] desk:mb-8">Location</h3>
          <address class="not-italic">
            Videolab<br>
            Torenallee 20<br>
            5617 BC Eindhoven<br>
            The Netherlands
          </address>
        </div>
        <div>
          <h3 class="mb-2 font-medium text-[#b4a9c4] desk:mb-8">Contact information</h3>
          <p>
            <a :href="PHONE_HREF" class="text-frost no-underline hover:text-white">{{ PHONE }}</a><br>
            <a :href="`mailto:${EMAIL}`" class="text-frost underline hover:text-white">{{ EMAIL }}</a>
          </p>
        </div>
        <!-- spans both columns, so it is as wide as the details above it -->
        <p class="col-span-2 -mt-4 text-justify text-xs leading-snug font-normal text-[#b4a9c4] hyphens-auto desk:mt-10 desk:fs-[10.5]">
          Entrance directly to the right after entering the Videolab main entrance.
        </p>
      </div>
    </div>

    <div :ref="bottom.target" class="pointer-events-none absolute inset-x-0 bottom-0 h-[42%]" aria-hidden="true" />
    <hr class="w-full border-0 border-t border-frost/25 desk:absolute desk:top-790 desk:left-137 desk:w-825 desk:border-t-[max(1px,calc(var(--spacing)*0.8))]">

    <img
      class="w-4/5 self-center desk:absolute desk:top-849 desk:left-303 desk:w-492"
      :class="bottom.reveal('translate-y-[10%]')"
      src="/images/ct-entrance.webp"
      alt="The 4DR Studios door with the dutchrosemedia and 4DR studios logos"
      width="645"
      height="645"
      loading="lazy"
    >
  </DesignStage>
</template>
