<script setup lang="ts">
const { baseURL } = useRuntimeConfig().app

const links = [
  { to: '/', label: 'Home' },
  { to: '/students', label: 'Students' },
  { to: '/about', label: 'About' },
]
</script>

<template>
  <header class="border-b border-rule bg-card">
    <div class="mx-auto flex h-14 max-w-4xl items-center justify-between gap-4 px-5">
      <NuxtLink to="/" class="flex items-center gap-2.5">
        <img :src="`${baseURL}logo.svg`" alt="" width="22" height="22">
        <span class="text-[14px] font-semibold tracking-tight">Student Directory</span>
      </NuxtLink>
      <nav class="flex items-center gap-1">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="rounded px-2.5 py-1.5 text-[13px] text-muted transition-colors hover:text-ink"
          active-class="bg-paper text-ink! font-medium"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
