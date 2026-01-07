<script setup lang="ts">
import type { Product } from '~~/types'

const route = useRoute()

const query = computed(() => ({
  title: route.query.title || undefined,
  sort: route.query.sort || undefined,
  category: route.query.category || undefined
}))

const { data: products } = await useFetch<Product[]>('/api/product-list', {
  query
})
</script>

<template>
  <div class="grid lg:grid-cols-3 gap-6">
    <FilterBox />

    <div
      class="col-span-full lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-6"
    >
      <AppliedFilters class="col-span-full" />

      <div
        v-for="product in products"
        :key="product.id"
        class="h-max bg-white rounded-3xl p-2 flex flex-col gap-4"
      >
        <NuxtImg
          :src="product.image"
          height="170px"
          class="h-42.5 w-full object-contain rounded-2xl bg-gray-25 p-2"
        />

        <span class="px-2 line-clamp-1 text-sm leading-6 font-bold">
          {{ product.title }}
        </span>

        <Button
          :to="`/products/${product.id}`"
          class="gap-2 border-gray-50!"
          outline
        >
          <span>مشاهده جزیات</span>
          <CustomIcon name="ic:left" color="currentColor" />
        </Button>
      </div>
    </div>
  </div>
</template>
