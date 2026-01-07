<script setup lang="ts">
import type { Product } from '~~/types'

const route = useRoute()

const { data } = await useFetch<Product>(
  `https://fakestoreapi.com/products/${route.params.id}`
)

useSeoMeta({
  title: data.value?.title
})
</script>

<template>
  <div v-if="data" class="flex flex-col gap-6">
    <div class="flex items-center gap-2 text-gray-500 text-sm leading-4">
      <CustomIcon
        name="ic:home"
        color="currentColor"
        size="18"
        class="shrink-0"
      />
      <span class="shrink-0">لیست محصولات‌</span>
      <CustomIcon name="ic:left" color="currentColor" class="shrink-0" />
      <span class="line-clamp-1">{{ data?.title }}</span>
    </div>

    <div class="bg-white shadow-xs rounded-3xl py-6 px-4">
      <h1
        class="text-blue-900 text-lg md:max-lg:text-xl font-bold leading-6 mb-6 line-clamp-1"
      >
        {{ data?.title }}
      </h1>

      <div class="relative">
        <div
          class="absolute size-10 rounded-[13px] bg-[#000]/50 flex items-center justify-center top-2 right-2"
        >
          <CustomIcon name="ic:search-zoom-in" color="white" size="24" />
        </div>

        <NuxtImg
          :src="data?.image"
          class="w-full h-58.75 md:h-77.5 bg-gray-25 object-contain rounded-2xl p-2"
        />
      </div>
    </div>

    <div class="bg-white shadow-xs rounded-3xl py-6 px-4">
      <h1 class="text-blue-900 text-xl font-bold leading-6 mb-4">مشخصات فنی</h1>

      <div class="flex flex-col gap-3">
        <LabelValue label="قیمت" :value="`${data.price} تومان`" />

        <LabelValue label="توضیحات" :value="data.description" />

        <LabelValue label="دسته بندی" :value="data.category" />

        <LabelValue label="رتبه" :value="data.rating.rate.toString()" />

        <LabelValue label="رتبه" :value="data.rating.count.toString()" />
      </div>
    </div>
  </div>
</template>
