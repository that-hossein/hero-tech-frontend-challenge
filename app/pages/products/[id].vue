<script setup lang="ts">
import type { Product } from '~~/types'

const route = useRoute()
const config = useRuntimeConfig()

const { data, error } = await useFetch<Product>(
  `https://fakestoreapi.com/products/${route.params.id}`
)

if (error.value || !data.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'محصول مورد نظر یافت نشد!'
  })
}

const canonical = computed(() =>
  new URL(
    route.path,
    (config.public.siteUrl as string) || 'https://website.com'
  ).toString()
)

const metaTitle = computed(() =>
  data.value?.title ? `${data.value.title} | فروشگاه` : 'محصول'
)
const metaDescription = computed(() => {
  const d = data.value?.description || ''
  // Keep it within reasonable length
  return d.length > 160 ? d.slice(0, 157) + '…' : d
})

const productJsonLd = computed(() => {
  const p = data.value!
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.title,
    image: [p.image],
    description: p.description,
    category: p.category,
    sku: String(p.id),
    offers: {
      '@type': 'Offer',
      url: new URL(
        `/products/${p.id}`,
        (config.public.siteUrl as string) || 'https://website.com'
      ).toString(),
      priceCurrency: 'IRR', // change if needed
      price: p.price,
      availability: 'https://schema.org/InStock'
    },
    aggregateRating: p.rating?.rate
      ? {
          '@type': 'AggregateRating',
          ratingValue: p.rating.rate,
          reviewCount: p.rating.count ?? 0
        }
      : undefined
  }
})

useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify(productJsonLd.value)
    }
  ],
  link: [{ rel: 'canonical', href: canonical.value }]
}))

useSeoMeta({
  title: metaTitle,
  description: metaDescription,

  ogTitle: metaTitle,
  ogDescription: metaDescription,
  ogType: 'website',
  ogUrl: canonical,
  ogImage: computed(() => data.value?.image)
})
</script>

<template>
  <div v-if="data" class="flex flex-col gap-6">
    <nav
      aria-label="Breadcrumb"
      class="flex items-center gap-2 text-gray-500 text-sm leading-4"
    >
      <NuxtLink
        to="/"
        class="shrink-0 inline-flex items-center gap-1 hover:underline"
      >
        <CustomIcon
          name="ic:home"
          color="currentColor"
          size="18"
          class="shrink-0"
        />
        <span>خانه</span>
      </NuxtLink>

      <CustomIcon name="ic:left" color="currentColor" class="shrink-0" />

      <NuxtLink to="/products" class="shrink-0 hover:underline"
        >لیست محصولات</NuxtLink
      >

      <CustomIcon name="ic:left" color="currentColor" class="shrink-0" />

      <span class="line-clamp-1" aria-current="page">{{ data.title }}</span>
    </nav>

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
      <h2 class="text-blue-900 text-xl font-bold leading-6 mb-4">مشخصات فنی</h2>

      <div class="flex flex-col gap-3">
        <LabelValue label="قیمت" :value="`${data.price} تومان`" />

        <LabelValue label="توضیحات" :value="data.description" />

        <LabelValue label="دسته بندی" :value="data.category" />

        <LabelValue label="رتبه" :value="data.rating.rate.toString()" />

        <LabelValue label="تعداد" :value="data.rating.count.toString()" />
      </div>
    </div>
  </div>
</template>
