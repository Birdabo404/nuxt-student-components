<script setup lang="ts">
import { students } from '~/data/students'

useHead({ title: 'Roster · Student Roster' })
</script>

<template>
  <div class="space-y-16 md:space-y-24">
    <header class="grid-12 gap-y-6">
      <h1 class="enter text-[40px] leading-[1.02] font-semibold tracking-[-0.045em] md:col-span-9 md:text-[64px] lg:text-[84px]">
        Roster
      </h1>
      <p class="max-w-[52ch] text-[15px] leading-relaxed text-muted md:col-span-6 md:col-start-4">
        Six fictional students. Each entry below is the same StudentCard component, given
        different props from app/data/students.ts.
      </p>
      <p class="font-mono text-[12px] text-muted md:col-span-3 md:self-end md:text-right">
        {{ String(students.length).padStart(2, '0') }} records
      </p>
    </header>

    <div class="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
      <StudentCard
        v-for="student in students"
        :key="student.studentId"
        v-bind="student"
      />
    </div>
  </div>
</template>
