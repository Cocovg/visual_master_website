<script setup lang="ts">
withDefaults(defineProps<{ to?: string; label: string }>(), { to: '#' })
</script>

<template>
  <a :href="to" class="arrow-link">
    <span>{{ label }}</span>
    <svg viewBox="0 0 48 24" aria-hidden="true">
      <path d="M2 12h40M32 3l10 9-10 9" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </a>
</template>

<style scoped>
.arrow-link {
  display: inline-flex;
  align-items: center;
  gap: 1rem;
  font-family: var(--font-display);
  font-weight: 800;
  font-stretch: 115%;
  text-transform: uppercase;
  text-decoration: none;
  font-size: 0.95rem;
  letter-spacing: 0.02em;
  color: inherit;
}

.arrow-link svg {
  width: 2.75rem;
  height: 1.5rem;
  transition: transform 0.2s ease;
}

.arrow-link:hover svg,
.arrow-link:focus-visible svg {
  transform: translateX(6px);
}
</style>
