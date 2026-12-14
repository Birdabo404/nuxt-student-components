<script setup lang="ts">
useHead({ title: 'Home · Student Directory' })

const concepts = [
  {
    tag: '01 · Components',
    title: 'Build once, reuse everywhere',
    description: 'The header, footer, cards and buttons are single .vue files placed in app/components and used on every page.',
  },
  {
    tag: '02 · Props',
    title: 'Same card, different data',
    description: 'Each card receives its content through typed props, so one StudentCard can show any student.',
  },
  {
    tag: '03 · Layout',
    title: 'Shared page frame',
    description: 'A default layout wraps every page with AppHeader and AppFooter, so navigation stays consistent.',
  },
]
</script>

<template>
  <div class="space-y-12">
    <section class="max-w-xl">
      <p class="font-mono text-[12px] uppercase tracking-wider text-accent">
        Activity &middot; Reusable components
      </p>
      <h1 class="mt-3 text-[28px] font-semibold leading-tight tracking-tight sm:text-[32px]">
        A small student directory built from reusable parts.
      </h1>
      <p class="mt-3 text-[15px] leading-relaxed text-muted">
        Every page on this site is assembled from a handful of Vue components. The data changes, the components stay the same.
      </p>
      <div class="mt-6 flex flex-wrap gap-2">
        <AppButton label="Browse students" to="/students" />
        <AppButton label="About the activity" color="neutral" to="/about" />
      </div>
    </section>

    <section>
      <h2 class="mb-3 border-b border-rule pb-2 text-[13px] font-medium text-muted">
        What this site demonstrates
      </h2>
      <div class="grid gap-3 sm:grid-cols-3">
        <InfoCard
          v-for="concept in concepts"
          :key="concept.tag"
          :tag="concept.tag"
          :title="concept.title"
          :description="concept.description"
        />
      </div>
    </section>
  </div>
</template>
