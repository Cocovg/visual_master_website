<template>
  <div class="layout">
    <header class="site-header">
      <NuxtLink to="/" class="logo">Visual Master</NuxtLink>
    </header>
    <main>
      <slot />
    </main>
    <footer class="site-footer">
      <small>&copy; {{ new Date().getFullYear() }} Visual Master</small>
    </footer>
  </div>
</template>
