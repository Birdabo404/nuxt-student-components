<script setup lang="ts">
type ButtonColor = 'primary' | 'neutral' | 'danger'

const props = withDefaults(defineProps<{
  label: string
  color?: ButtonColor
  to?: string
  type?: 'button' | 'submit' | 'reset'
}>(), {
  color: 'primary',
  type: 'button',
})

const colorClasses: Record<ButtonColor, string> = {
  primary: 'border-ink bg-ink text-paper hover:bg-ink-soft',
  neutral: 'border-ink/25 text-ink hover:border-ink',
  danger: 'border-accent bg-accent text-white hover:bg-accent-dark',
}

const classes = computed(() => [
  'inline-flex h-11 items-center justify-center gap-2 border px-4 text-[13px] font-medium whitespace-nowrap transition-[background-color,border-color,transform] duration-150 hover:-translate-y-px active:translate-y-px sm:h-8 sm:px-3',
  colorClasses[props.color],
])
</script>

<template>
  <NuxtLink v-if="to" :to="to" :class="classes">
    <slot>{{ label }}</slot>
  </NuxtLink>
  <button v-else :type="type" :class="classes">
    <slot>{{ label }}</slot>
  </button>
</template>
