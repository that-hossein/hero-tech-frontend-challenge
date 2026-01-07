<script setup lang="ts">
defineProps<{
  label: string
  value: string
}>()
</script>

<template>
  <div class="flex flex-col md:flex-row gap-3 items-stretch w-full">
    <div
      class="shrink-0 px-4 min-h-12 flex items-center min-w-43 bg-gray-25 rounded-2xl md:rounded-l-sm text-sm text-gray-600"
    >
      {{ label }}
    </div>

    <div
      class="grow px-4 min-h-12 flex items-center min-w-43 bg-gray-25 rounded-2xl md:rounded-r-sm text-body-3 font-bold text-gray-800"
    >
      {{ value }}
    </div>
  </div>
</template>
