<script setup lang="ts">
defineProps<{
  title: string
  description: string
  index?: string
}>()
</script>

<template>
  <article class="grid gap-y-1.5 border-t border-rule py-5 md:grid-cols-9 md:gap-x-6">
    <h3 class="flex gap-3 text-[15px] font-semibold tracking-tight md:col-span-3">
      <span v-if="index" class="font-mono text-[12px] leading-[22px] font-normal text-muted">{{ index }}</span>
      {{ title }}
    </h3>
    <p class="max-w-[60ch] text-[14px] leading-relaxed text-muted md:col-span-6">
      {{ description }}
    </p>
  </article>
</template>
