<script setup lang="ts">
useHead({ title: 'About · Student Directory' })

const notes = [
  {
    title: 'Objective',
    description: 'Practice splitting a website into reusable components and passing data into them with props.',
  },
  {
    title: 'Tools',
    description: 'Nuxt 4 with TypeScript for the pages and components, and Tailwind CSS v4 for styling.',
  },
  {
    title: 'Takeaway',
    description: 'Typed props make components predictable: the editor flags a missing name or a wrong color before the page runs.',
  },
]

const buttons = [
  { label: 'Save record', color: 'primary' },
  { label: 'Cancel', color: 'neutral' },
  { label: 'Delete record', color: 'danger' },
] as const
</script>

<template>
  <div class="space-y-12">
    <section class="max-w-xl">
      <h1 class="text-[22px] font-semibold tracking-tight">
        About this activity
      </h1>
      <p class="mt-2 text-[15px] leading-relaxed text-muted">
        A school exercise on Vue components and props, built as a simple student information site.
      </p>
    </section>

    <section class="grid gap-3 sm:grid-cols-3">
      <InfoCard
        v-for="note in notes"
        :key="note.title"
        :title="note.title"
        :description="note.description"
      />
    </section>

    <section>
      <h2 class="mb-3 border-b border-rule pb-2 text-[13px] font-medium text-muted">
        AppButton props
      </h2>
      <div class="divide-y divide-rule rounded-md border border-rule bg-card">
        <div
          v-for="button in buttons"
          :key="button.color"
          class="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <code class="font-mono text-[12px] text-muted">label="{{ button.label }}" color="{{ button.color }}"</code>
          <AppButton :label="button.label" :color="button.color" />
        </div>
        <div class="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <code class="font-mono text-[12px] text-muted">label="Home" color="neutral" to="/"</code>
          <AppButton label="Home" color="neutral" to="/" />
        </div>
        <div class="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <code class="font-mono text-[12px] text-muted">label="Students" + slot content</code>
          <AppButton label="Students" to="/students">
            View all students &rarr;
          </AppButton>
        </div>
      </div>
    </section>
  </div>
</template>
