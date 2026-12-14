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

const intake = computed(() => props.studentId.slice(0, props.studentId.indexOf('-') + 1))
const serial = computed(() => props.studentId.slice(intake.value.length))
</script>

<template>
  <article class="border-t border-ink pt-3">
    <div class="flex justify-between font-mono text-[12px] text-muted">
      <span>Student ID</span>
      <span>Year {{ year }}</span>
    </div>
    <p class="mt-5 font-mono text-[30px] leading-none tracking-[-0.04em] lg:text-[34px]">
      <span class="text-muted">{{ intake }}</span>{{ serial }}
    </p>
    <img
      v-if="photo"
      :src="`${baseURL}${photo}`"
      :alt="`Photo of ${name}`"
      class="mt-6 aspect-[4/5] w-24 object-cover"
    >
    <h2 class="mt-7 text-[17px] font-semibold tracking-tight">
      {{ name }}
    </h2>
    <p class="text-[13px] text-muted">
      {{ course }}
    </p>
    <p class="mt-3 max-w-[42ch] text-[14px] leading-relaxed">
      {{ bio }}
    </p>
  </article>
</template>
