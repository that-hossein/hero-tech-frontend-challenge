<script setup lang="ts">
const socialLinks = [
  { key: 'telegram', title: 'تلگرام', to: '#', icon: 'ic:telegram' },
  { key: 'instagram', title: 'اینستاگرام', to: '#', icon: 'ic:instagram' },
  { key: 'twitter', title: 'توییتر', to: '#', icon: 'ic:twitter' },
  { key: 'youtube', title: 'یوتوب', to: '#', icon: 'ic:youtube' },
  { key: 'linkedin', title: 'لینکدین', to: '#', icon: 'ic:linkedin' }
]

const sections = [
  {
    title: 'دسترسی سریع',
    items: [
      { title: 'درباره ما', to: '#', icon: null },
      { title: 'بلاگ', to: '#', icon: null },
      { title: 'تماس با ما', to: '#', icon: null },
      { title: 'خدمات پس از فروش', to: '#', icon: null }
    ]
  },
  {
    title: 'راهنمای سایت',
    items: [
      { title: 'قوانین و مقررات', to: '#', icon: null },
      { title: 'دریافت مشاوره', to: '#', icon: null },
      { title: 'انتقادات و پیشنهادات', to: '#', icon: null }
    ]
  },
  {
    title: 'شبکه‌های اجتماعی',
    items: socialLinks.filter((item) =>
      ['telegram', 'instagram', 'linkedin'].includes(item.key)
    )
  }
]
</script>

<template>
  <footer class="bg-white rounded-t-2xl shadow-reverse-sm pt-40 md:pt-10 mt-10">
    <div class="flex justify-center px-9 md:px20 lg:px-41">
      <p
        class="hidden md:block text-body-3 text-gray-700 w-1/3 shrink-0 self-end mb-17.25 lg:mb-15"
      >
        هفت روز هفته از ۸ صبح تا ۱۲ شب پاسخگو هستیم
      </p>

      <div class="grid grid-cols-2 md:grid-cols-3 gap-y-17 gap-x-4 mb-11 grow">
        <div
          v-for="section in sections"
          :key="section.title"
          class="flex flex-col gap-6"
        >
          <h4 class="text-gray-900 text-xl leading-6 font-bold">
            {{ section.title }}
          </h4>

          <div class="flex flex-col gap-4">
            <NuxtLink
              v-for="item in section.items"
              :key="item.title"
              :to="item.to"
              class="flex items-center gap-3"
            >
              <CustomIcon
                v-if="item.icon"
                :name="item.icon"
                class="text-gray-500"
                color="currentColor"
                size="24"
              />

              <span class="text-gray-800 text-body-3">{{ item.title }}</span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>

    <div
      class="flex flex-col items-center gap-4 bg-gray-15 rounded-t-2xl shadow-sm pt-7.5 lg:pt-10 pb-10 md:pb-7.5 lg:pb-6 px-5"
    >
      <p class="text-gray-700 text-body-3 text-center max-w-[320px]">
        تمامی حقوق مادی و معنوی این وبسایت متعلق به می‌باشد و هر گونه کپی برداری
        پیگرد قانونی دارد.
      </p>

      <div class="flex items-center justify-center gap-4">
        <NuxtLink
          v-for="item in socialLinks.reverse()"
          :key="item.key"
          :to="item.to"
        >
          <CustomIcon
            :name="item.icon"
            color="currentColor"
            :class="{
              'text-primary': item.key === 'twitter',
              'text-red-200': item.key !== 'twitter'
            }"
            size="21"
          />
        </NuxtLink>
      </div>

      <div
        class="md:absolute md:left-20 lg:left-41 flex items-center justify-center gap-4"
      >
        <NuxtLink
          to="#"
          class="size-18 bg-white rounded-md flex items-center justify-center p-2.5"
        >
          <NuxtImg src="/samandehi.png" class="size-full object-contain" />
        </NuxtLink>

        <NuxtLink
          to="#"
          class="size-18 bg-white rounded-md flex items-center justify-center p-2.5"
        >
          <NuxtImg src="/enamad.png" class="size-full object-contain" />
        </NuxtLink>
      </div>
    </div>
  </footer>
</template>
