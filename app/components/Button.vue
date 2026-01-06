<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

const props = defineProps<{
  outline?: boolean
  to?: string | RouteLocationRaw
  icon?: boolean
  disabled?: boolean
}>()

const component = computed(() => {
  if (props.to) {
    return {
      is: defineNuxtLink({}),
      bind: {
        to: props.to
      }
    }
  }

  return {
    is: 'button',
    bind: {}
  }
})

const classes = computed(() => {
  const classes = [
    'h-10',
    'p-3',
    'text-sm',
    'font-bold',
    'leading-4',
    'border',
    'flex',
    'items-center',
    'justify-center',
    'transition-all'
  ]

  if (props.outline) {
    classes.push('border-primary', 'text-primary')
  } else {
    classes.push('border-transparent', 'bg-primary', 'text-white')
  }

  if (props.icon) {
    classes.push('w-10', 'rounded-lg')
  } else {
    classes.push('rounded-2xl')
  }

  classes.push(props.disabled ? 'opacity-50' : 'cursor-pointer')

  return classes
})
</script>

<template>
  <component
    :is="component.is"
    v-bind="component.bind"
    :class="classes"
    :disabled="props.disabled"
  >
    <slot />
  </component>
</template>
