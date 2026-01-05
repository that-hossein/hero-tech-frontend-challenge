<script setup lang="ts">
const props = defineProps<{
  name: string
  color?: string
}>()

const customize = (content: string) => {
  if (!props.color) return content

  return content.replace(/stroke="[^"]*"/g, `stroke="${props.color}"`)
}
</script>

<template>
  <Icon :name="props.name" :customize="customize" mode="svg" />
</template>
