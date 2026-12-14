<script setup lang="ts">
import { students } from '~/data/students'

useHead({ title: 'Student Roster' })

const components = [
  {
    title: 'AppHeader',
    description: 'The wordmark and the three page links at the top. It underlines the page you are on.',
  },
  {
    title: 'AppFooter',
    description: 'The credit line at the bottom of every page.',
  },
  {
    title: 'StudentCard',
    description: 'One student: ID, name, course, year and a short note. Every value arrives as a typed prop.',
  },
  {
    title: 'InfoCard',
    description: 'A title and a description, nothing more. This list is made of five of them.',
  },
  {
    title: 'AppButton',
    description: 'Takes a label and a color. Give it a to prop and it becomes a link.',
  },
]

const preview = students.slice(0, 3)
</script>

<template>
  <div class="space-y-20 md:space-y-28">
    <section class="grid-12 gap-y-8">
      <h1 class="enter text-[40px] leading-[1.02] font-semibold tracking-[-0.045em] md:col-span-11 md:text-[64px] lg:text-[84px]">
        A class roster put together from five small Vue components.
      </h1>
      <p class="max-w-[52ch] text-[15px] leading-relaxed text-muted md:col-span-6 md:col-start-4">
        This is a school activity on components and props. Each component is written once in
        app/components. The pages only pass it data, and the component decides how that data looks.
      </p>
    </section>

    <section class="grid-12 gap-y-4" aria-labelledby="components-heading">
      <h2 id="components-heading" class="text-[13px] font-medium md:col-span-3 md:pt-5">
        The components
      </h2>
      <div class="border-b border-rule md:col-span-9">
        <InfoCard
          v-for="(item, i) in components"
          :key="item.title"
          :index="String(i + 1).padStart(2, '0')"
          :title="item.title"
          :description="item.description"
        />
      </div>
    </section>

    <section class="grid-12 gap-y-4" aria-labelledby="roster-heading">
      <h2 id="roster-heading" class="text-[13px] font-medium md:col-span-3 md:pt-5">
        From the roster
      </h2>
      <div class="md:col-span-9">
        <ul class="border-b border-rule">
          <li v-for="student in preview" :key="student.studentId" class="border-t border-rule">
            <NuxtLink
              to="/students"
              class="grid grid-cols-[auto_1fr] items-baseline gap-x-6 py-5 transition-transform duration-150 hover:translate-x-0.5 md:grid-cols-9"
            >
              <span class="font-mono text-[13px] md:col-span-3">{{ student.studentId }}</span>
              <span class="text-[14px] font-medium md:col-span-3">{{ student.name }}</span>
              <span class="hidden text-[13px] text-muted md:col-span-3 md:block">{{ student.course }}</span>
            </NuxtLink>
          </li>
        </ul>
        <AppButton class="mt-6" :label="`See all ${students.length} students`" to="/students" />
      </div>
    </section>
  </div>
</template>
