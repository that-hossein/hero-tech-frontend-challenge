<script setup lang="ts">
defineProps<{
  prependIcon?: string
}>()

const model = defineModel<string>('modelValue')
const emits = defineEmits<{
  clear: []
}>()

const onClear = () => {
  model.value = ''
  emits('clear')
}
</script>

<template>
  <div
    class="w-full h-10 px-4 py-2 rounded-xl border border-primary bg-gray-25 flex items-center gap-4"
  >
    <template v-if="prependIcon">
      <CustomIcon
        :name="prependIcon"
        class="text-primary shrink-0"
        color="currentColor"
      />

      <div class="h-full w-px rounded-xs bg-[#D1DBE8]"></div>
    </template>

    <input v-model="model" class="w-full h-full outline-0 grow" />

    <CustomIcon
      v-if="model"
      name="ic:close"
      class="cursor-pointer"
      @click="onClear"
    />
  </div>
</template>
