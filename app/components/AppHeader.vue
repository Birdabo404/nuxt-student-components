<script setup lang="ts">
const links = [
  { to: '/', label: 'Home' },
  { to: '/students', label: 'Roster' },
  { to: '/about', label: 'About' },
]
</script>

<template>
  <header class="border-b border-rule">
    <div class="wrap grid-12 items-center py-2 md:py-5">
      <NuxtLink
        to="/"
        class="flex min-h-11 items-center gap-2.5 text-[14px] font-semibold tracking-tight md:col-span-3 md:min-h-0"
      >
        <span class="size-2.5 bg-accent" aria-hidden="true" />
        Student Roster
      </NuxtLink>
      <nav aria-label="Main" class="md:col-span-9">
        <ul class="flex gap-6">
          <li v-for="link in links" :key="link.to">
            <NuxtLink
              :to="link.to"
              class="flex min-h-11 items-center text-[14px] text-muted transition-colors hover:text-ink aria-[current=page]:text-ink md:min-h-0"
            >
              <span class="link">{{ link.label }}</span>
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
