<script setup lang="ts">
const route = useRoute()
const router = useRouter()

const appliedFilters = computed(() => {
  const { title, sort, category } = route.query

  if (!title && !sort && (!category || !category.length)) {
    return null
  }

  let normalizedSort: string | null = null
  if (sort && (sort.includes('count') || sort.includes('rate'))) {
    normalizedSort = sort.includes('count') ? 'تعداد' : 'رتبه'
  }

  let normalizedCategory: string[] = []
  if (category) {
    normalizedCategory = Array.isArray(category)
      ? (category as string[])
      : [category.toString()]
  }

  return {
    title: title?.toString(),
    sort: normalizedSort,
    category: normalizedCategory
  }
})

const clearTitle = () => {
  router.replace({
    query: {
      ...route.query,
      title: undefined
    }
  })
}

const clearSort = () => {
  router.replace({
    query: {
      ...route.query,
      sort: undefined
    }
  })
}

const clearCategory = (value: string) => {
  const { category } = route.query

  let categories: string[] | undefined = []

  if (Array.isArray(category)) {
    categories = category.filter(
      (item) => item?.toString() !== value
    ) as string[]
  } else {
    categories =
      category?.toString() === value
        ? undefined
        : category
        ? [category.toString() || '']
        : undefined
  }

  router.replace({
    query: {
      ...route.query,
      category: categories
    }
  })
}
</script>

<template>
  <div
    v-if="appliedFilters"
    class="rounded-3xl bg-white p-4 shadow-md flex flex-col md:flex-row items-center h-max justify-between gap-4"
  >
    <span class="text-sm leading-4 text-gray-900 shrink-0"
      >فیلترهای اعمال شده</span
    >

    <div class="flex flex-wrap items-center gap-3">
      <Chip
        v-if="appliedFilters?.title"
        icon="ic:search"
        :title="appliedFilters.title"
        @clear="clearTitle"
      />

      <Chip
        v-if="appliedFilters.sort"
        icon="ic:sort-amount-down"
        :title="appliedFilters.sort"
        @clear="clearSort"
      />

      <Chip
        v-for="item in appliedFilters.category"
        icon="ic:tag"
        :key="item"
        :title="item"
        @clear="clearCategory(item)"
      />
    </div>
  </div>
</template>
