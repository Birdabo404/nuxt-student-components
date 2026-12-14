<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-rule">
    <div class="mx-auto flex max-w-4xl flex-col gap-1 px-5 py-6 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>Made by Clyde Heinrich</p>
      <p class="font-mono text-[12px]">Nuxt components activity &middot; {{ year }}</p>
    </div>
  </footer>
</template>
