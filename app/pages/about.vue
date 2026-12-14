<script setup lang="ts">
useHead({ title: 'About · Student Roster' })

const brief = [
  {
    title: 'Five components',
    description: 'A header, a footer, a student card, an info card and a button, each in its own file in app/components.',
  },
  {
    title: 'Typed props',
    description: 'Cards and buttons get their content through props declared with defineProps and a TypeScript type, so a missing name or an unknown color fails the type check.',
  },
  {
    title: 'One layout',
    description: 'Home, Roster and About share the same header and footer through the default layout.',
  },
]

const buttons = [
  { label: 'Save changes', color: 'primary' },
  { label: 'Cancel', color: 'neutral' },
  { label: 'Remove student', color: 'danger' },
] as const
</script>

<template>
  <div class="space-y-20 md:space-y-28">
    <header class="grid-12 gap-y-8">
      <h1 class="enter text-[40px] leading-[1.02] font-semibold tracking-[-0.045em] md:col-span-11 md:text-[64px] lg:text-[84px]">
        About this activity
      </h1>
      <p class="max-w-[52ch] text-[15px] leading-relaxed text-muted md:col-span-6 md:col-start-4">
        A school exercise in splitting a website into reusable Vue components and passing data
        into them with props. Built by Clyde Heinrich with Nuxt 4, TypeScript and Tailwind CSS v4.
      </p>
    </header>

    <section class="grid-12 gap-y-4" aria-labelledby="brief-heading">
      <h2 id="brief-heading" class="text-[13px] font-medium md:col-span-3 md:pt-5">
        The brief
      </h2>
      <div class="border-b border-rule md:col-span-9">
        <InfoCard
          v-for="item in brief"
          :key="item.title"
          :title="item.title"
          :description="item.description"
        />
      </div>
    </section>

    <section class="grid-12 gap-y-4" aria-labelledby="buttons-heading">
      <h2 id="buttons-heading" class="text-[13px] font-medium md:col-span-3 md:pt-5">
        AppButton props
      </h2>
      <ul class="border-b border-rule md:col-span-9">
        <li
          v-for="button in buttons"
          :key="button.color"
          class="grid gap-y-3 border-t border-rule py-4 md:grid-cols-9 md:items-center md:py-3.5 md:gap-x-6"
        >
          <code class="font-mono text-[13px] break-words md:col-span-6">color="{{ button.color }}" label="{{ button.label }}"</code>
          <div class="md:col-span-3">
            <AppButton :label="button.label" :color="button.color" />
          </div>
        </li>
        <li class="grid gap-y-3 border-t border-rule py-4 md:grid-cols-9 md:items-center md:py-3.5 md:gap-x-6">
          <code class="font-mono text-[13px] break-words md:col-span-6">color="neutral" label="Back to home" to="/"</code>
          <div class="md:col-span-3">
            <AppButton label="Back to home" color="neutral" to="/" />
          </div>
        </li>
        <li class="grid gap-y-3 border-t border-rule py-4 md:grid-cols-9 md:items-center md:py-3.5 md:gap-x-6">
          <code class="font-mono text-[13px] break-words md:col-span-6">label="Roster" to="/students" + slot text</code>
          <div class="md:col-span-3">
            <AppButton label="Roster" to="/students">
              Open the roster
            </AppButton>
          </div>
        </li>
      </ul>
    </section>
  </div>
</template>
