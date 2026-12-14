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
  primary: 'border-accent bg-accent text-white hover:bg-accent-dark',
  neutral: 'border-rule bg-card text-ink hover:border-muted/40 hover:bg-paper',
  danger: 'border-danger bg-danger text-white hover:bg-danger-dark',
}

const classes = computed(() => [
  'inline-flex h-8 items-center justify-center gap-1.5 rounded-md border px-3 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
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
