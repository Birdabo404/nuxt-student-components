<script setup lang="ts">
import { students } from '~/data/students'

useHead({ title: 'Students · Student Directory' })
</script>

<template>
  <div>
    <header class="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-rule pb-4">
      <div>
        <h1 class="text-[22px] font-semibold tracking-tight">
          Students
        </h1>
        <p class="mt-1 text-[13px] text-muted">
          Each card below is the same StudentCard component with different props.
        </p>
      </div>
      <span class="font-mono text-[12px] text-muted">{{ students.length }} records</span>
    </header>

    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <StudentCard
        v-for="student in students"
        :key="student.studentId"
        v-bind="student"
      />
    </div>
  </div>
</template>
