<script setup lang="ts">
defineProps<{
  title: string
  icon: string
}>()

const emits = defineEmits<{
  clear: []
}>()
</script>

<template>
  <div
    class="bg-[#FCE5EE] rounded-2xl flex items-center gap-2.5 p-2 text-xs leading-4 text-[#0A2A51]"
  >
    <CustomIcon :name="icon" color="currentColor" />
    <span>{{ title }}</span>
    <CustomIcon
      name="ic:close"
      color="currentColor"
      class="cursor-pointer"
      @click="emits('clear')"
    />
  </div>
</template>
