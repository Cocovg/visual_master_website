<script setup lang="ts">
withDefaults(defineProps<{ to?: string; label: string }>(), { to: '#' })
</script>

<template>
  <a :href="to" class="arrow-link">
    <span class="arrow-link__label">{{ label }}</span>
    <svg class="arrow-link__arrow" viewBox="0 0 40 30" aria-hidden="true">
      <path d="M3 15h31M22 4l12 11-12 11" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </a>
</template>

<style scoped>
.arrow-link {
  display: inline-flex;
  align-items: center;
  font-family: var(--font-display);
  font-weight: 800;
  text-transform: uppercase;
  text-decoration: none;
  color: inherit;
}

.arrow-link__arrow {
  width: 1.6em;
  height: 1.2em;
  flex: none;
  transition: transform 0.2s ease;
}

.arrow-link:hover .arrow-link__arrow,
.arrow-link:focus-visible .arrow-link__arrow {
  transform: translateX(5px);
}
</style>
