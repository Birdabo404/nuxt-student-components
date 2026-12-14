<script setup lang="ts">
const props = defineProps<{
  name: string
  studentId: string
  course: string
  year: number
  bio: string
  photo?: string
}>()

const { baseURL } = useRuntimeConfig().app

const initials = computed(() =>
  props.name
    .split(' ')
    .map(part => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase(),
)
</script>

<template>
  <article class="flex flex-col rounded-md border border-rule bg-card">
    <div class="flex items-center justify-between border-b border-rule px-4 py-2 font-mono text-[11px] uppercase tracking-wider">
      <span class="text-muted">Student ID</span>
      <span class="text-accent">{{ studentId }}</span>
    </div>

    <div class="flex items-center gap-3.5 px-4 pt-4">
      <img
        v-if="photo"
        :src="`${baseURL}${photo}`"
        :alt="name"
        class="size-12 rounded border border-rule object-cover"
      >
      <div
        v-else
        class="flex size-12 shrink-0 items-center justify-center rounded border border-rule bg-paper font-mono text-[14px] font-medium"
        aria-hidden="true"
      >
        {{ initials }}
      </div>
      <div class="min-w-0">
        <h3 class="truncate text-[15px] font-semibold">
          {{ name }}
        </h3>
        <p class="text-[13px] text-muted">
          {{ course }}
        </p>
      </div>
    </div>

    <dl class="mx-4 mt-4 border-y border-rule text-[13px]">
      <div class="flex justify-between gap-4 py-1.5">
        <dt class="text-muted">
          Year level
        </dt>
        <dd class="font-mono font-medium">
          {{ year }}
        </dd>
      </div>
    </dl>

    <p class="px-4 py-3.5 text-[13px] leading-relaxed text-muted">
      {{ bio }}
    </p>
  </article>
</template>
