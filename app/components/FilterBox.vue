<script setup lang="ts">
const router = useRouter()
const route = useRoute()

let sortFromQuery = ''
if (
  route.query.sort &&
  ['count_asc', 'count_desc', 'rate_asc', 'rate_desc'].includes(
    route.query.sort.toString()
  )
) {
  sortFromQuery = route.query.sort.toString()
}

let categoryFromQuery: string[] = []
if (route.query.category) {
  categoryFromQuery = route.query.category
    ? Array.isArray(route.query.category)
      ? (route.query.category as string[])
      : [route.query.category.toString()]
    : []
}

const state = reactive({
  searchTerm: route.query.title?.toString() || '',
  sort: sortFromQuery,
  categories: categoryFromQuery,
  sortOpen: true,
  categoriesOpen: true
})

const toggle = (type: 'sort' | 'categories') => {
  state[`${type}Open`] = !state[`${type}Open`]
}

const sortItems = [
  { key: 'count_asc', title: 'تعداد: کم به زیاد' },
  { key: 'count_desc', title: 'تعداد: زیاد به کم' },
  { key: 'rate_desc', title: 'رتبه: زیاد به کم' },
  { key: 'rate_asc', title: 'رتبه: کم به زیاد' }
]

const { data: categoryItems } = useFetch('/api/category-list')

const updateRoute = () => {
  router.replace({
    query: {
      ...route.query,
      title: state.searchTerm || undefined,
      sort: state.sort || undefined,
      category: state.categories.length ? state.categories : undefined
    }
  })
}

watch(
  () => [state.sort, state.categories],
  () => updateRoute(),
  { immediate: true }
)

const updateState = () => {
  const { title, sort, category } = route.query

  state.searchTerm = title && title.length ? title.toString() : ''

  state.sort =
    sort &&
    ['count_asc', 'count_desc', 'rate_asc', 'rate_desc'].includes(
      sort.toString()
    )
      ? sort.toString()
      : ''

  state.categories = category
    ? Array.isArray(category)
      ? (category as string[])
      : [category.toString()]
    : []
}

watch(
  () => route.query,
  () => updateState()
)
</script>

<template>
  <div class="grid sm:grid-cols-2 lg:grid-cols-1 gap-4 h-max">
    <div
      class="col-span-full rounded-3xl bg-white p-4 shadow-md flex flex-col gap-4"
    >
      <span class="text-gray-700 text-body-3">فیلتر و جستجو</span>

      <Input
        v-model="state.searchTerm"
        prepend-icon="ic:search"
        @clear="updateRoute"
      />

      <Button class="w-full" :disabled="!state.searchTerm" @click="updateRoute">
        جستجو
      </Button>
    </div>

    <div class="rounded-3xl bg-white p-4 shadow-md">
      <div
        class="flex items-center justify-between cursor-pointer select-none"
        @click="toggle('sort')"
      >
        <span class="text-gray-700 text-body-3 leading-4">مرتب سازی</span>

        <CustomIcon
          name="ic:arrow-down"
          :class="[
            'transition-all',
            {
              'rotate-180': state.sortOpen
            }
          ]"
        />
      </div>

      <div v-if="state.sortOpen" class="pt-5 pb-2 flex flex-col gap-5">
        <div
          v-for="item in sortItems"
          :key="item.key"
          class="flex items-center gap-3 cursor-pointer"
        >
          <input
            v-model="state.sort"
            :value="item.key"
            type="radio"
            class="cursor-pointer"
            :id="item.key"
          />

          <label
            :for="item.key"
            :class="[
              'transition-all text-xs leading-4 cursor-pointer',
              {
                'text-gray-800': state.sort === item.key,
                'text-gray-500': state.sort !== item.key
              }
            ]"
          >
            {{ item.title }}
          </label>
        </div>
      </div>
    </div>

    <div class="rounded-3xl bg-white p-4 shadow-md">
      <div
        class="flex items-center justify-between cursor-pointer select-none"
        @click="toggle('categories')"
      >
        <span class="text-gray-700 text-body-3 leading-4">دسته بندی</span>

        <CustomIcon
          name="ic:arrow-down"
          :class="[
            'transition-all',
            {
              'rotate-180': state.categoriesOpen
            }
          ]"
        />
      </div>

      <div v-if="state.categoriesOpen" class="pt-5 pb-2 flex flex-col gap-5">
        <div
          v-for="item in categoryItems"
          :key="item.title"
          class="flex items-center gap-3 cursor-pointer"
        >
          <input
            v-model="state.categories"
            :value="item.title"
            type="checkbox"
            class="cursor-pointer"
            :id="item.title"
          />

          <label
            :for="item.title"
            :class="[
              'transition-all text-xs leading-4 cursor-pointer grow',
              {
                'text-gray-800': state.categories.includes(item.title),
                'text-gray-500': !state.categories.includes(item.title)
              }
            ]"
          >
            {{ item.title }}
          </label>

          <div
            :class="[
              'transition-all size-6 rounded-md px-2 flex items-center justify-center text-white text-xs leading-4',
              {
                'bg-primary': state.categories.includes(item.title),
                'bg-[#141928]': !state.categories.includes(item.title)
              }
            ]"
          >
            <span>{{ item.count }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
