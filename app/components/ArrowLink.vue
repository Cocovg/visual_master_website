<script setup lang="ts">
// Uppercase link with an arrow. Size the arrow from the parent with [&_svg]:… classes.
withDefaults(defineProps<{ to?: string; label: string }>(), { to: '#' })
</script>

<template>
  <a :href="to" class="group inline-flex items-center font-display font-extrabold uppercase no-underline">
    <span>{{ label }}</span>
    <svg class="h-[1.2em] w-[1.6em] flex-none transition-transform duration-200 group-hover:translate-x-[5px] group-focus-visible:translate-x-[5px]" viewBox="0 0 40 30" aria-hidden="true">
      <path d="M3 15h31M22 4l12 11-12 11" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </a>
</template>
