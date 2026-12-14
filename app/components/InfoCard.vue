<script setup lang="ts">
defineProps<{
  title: string
  description: string
  tag?: string
}>()
</script>

<template>
  <article class="rounded-md border border-rule bg-card p-4">
    <p v-if="tag" class="mb-2 font-mono text-[11px] uppercase tracking-wider text-accent">
      {{ tag }}
    </p>
    <h3 class="text-[14px] font-semibold">
      {{ title }}
    </h3>
    <p class="mt-1 text-[13px] leading-relaxed text-muted">
      {{ description }}
    </p>
  </article>
</template>
