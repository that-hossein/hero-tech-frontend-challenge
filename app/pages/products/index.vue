<script setup lang="ts">
import type { Product } from '~~/types'

const route = useRoute()
const config = useRuntimeConfig()

const query = computed(() => ({
  title: route.query.title || undefined,
  sort: route.query.sort || undefined,
  category: route.query.category || undefined
}))

const { data: products, pending } = await useFetch<Product[]>(
  '/api/product-list',
  {
    query
  }
)

const categoryLabel = computed(() =>
  route.query.category ? `دسته ${route.query.category}` : 'همه محصولات'
)
const searchLabel = computed(() =>
  route.query.title ? `نتایج برای «${route.query.title}»` : ''
)

const pageTitle = computed(() => {
  const base = 'لیست محصولات'
  const parts = [base, categoryLabel.value, searchLabel.value].filter(Boolean)
  return parts.join(' | ')
})

const pageDescription = computed(() => {
  const base =
    'مشاهده و مقایسه محصولات با امکان فیلتر بر اساس دسته‌بندی، عنوان و مرتب‌سازی.'
  if (route.query.title)
    return `نتایج جستجو برای «${route.query.title}». ${base}`
  if (route.query.category) return `محصولات ${route.query.category}. ${base}`
  return base
})

const canonical = computed(() => {
  const url = new URL(
    route.path,
    (config.public.siteUrl as string) || 'https://website.com'
  )
  if (route.query.category)
    url.searchParams.set('category', String(route.query.category))
  if (route.query.title)
    url.searchParams.set('title', String(route.query.title))
  return url.toString()
})

const itemListJsonLd = computed(() => {
  const items = (products.value || []).slice(0, 20).map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    url: new URL(
      `/products/${p.id}`,
      (config.public.siteUrl as string) || 'https://website.com'
    ).toString(),
    name: p.title
  }))

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items
  }
})

useHead(() => ({
  title: pageTitle.value,
  link: [{ rel: 'canonical', href: canonical.value }],
  meta: [
    { name: 'description', content: pageDescription.value },
    { property: 'og:title', content: pageTitle.value },
    { property: 'og:description', content: pageDescription.value },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: canonical.value }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify(itemListJsonLd.value)
    }
  ]
}))
</script>

<template>
  <div class="grid lg:grid-cols-3 gap-6">
    <FilterBox />

    <div
      class="col-span-full lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-6 h-max"
    >
      <AppliedFilters class="col-span-full" />

      <div
        v-if="pending"
        class="col-span-full p-6 flex items-center justify-center"
      >
        در حال بارگذاری ...
      </div>

      <template v-else>
        <div
          v-if="!products || !products.length"
          class="col-span-full p-6 flex items-center justify-center"
        >
          محصولی یافت نشد!
        </div>

        <div
          v-for="product in products"
          :key="product.id"
          class="bg-white rounded-3xl p-2 flex flex-col gap-4"
        >
          <NuxtImg
            :src="product.image"
            :alt="product.title"
            height="170px"
            class="h-42.5 w-full object-contain rounded-2xl bg-gray-25 p-2"
          />

          <h2 class="px-2 line-clamp-1 text-sm leading-6 font-bold">
            {{ product.title }}
          </h2>

          <Button
            :to="`/products/${product.id}`"
            class="gap-2 border-gray-50!"
            outline
          >
            <span>مشاهده جزیات</span>
            <CustomIcon name="ic:left" color="currentColor" />
          </Button>
        </div>
      </template>
    </div>
  </div>
</template>
