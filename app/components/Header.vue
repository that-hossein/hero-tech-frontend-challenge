<script setup lang="ts">
const menuItems = [
  {
    text: 'لیست محصولات',
    icon: 'ic:teacher',
    mdIcon: 'ic:category-2',
    to: '/products'
  },
  {
    text: 'دریافت مشاوره',
    icon: 'ic:cup',
    mdIcon: 'ic:book',
    to: '#'
  },
  {
    text: 'سوالات متداول',
    icon: 'ic:message-question',
    to: '#'
  },
  {
    text: 'تماس با ما',
    icon: 'ic:call',
    to: '#'
  }
]
</script>

<template>
  <header class="bg-white shadow-sm rounded-b-2xl px-4 py-4 sm:py-10">
    <div class="flex sm:hidden items-center justify-between">
      <Button icon outline>
        <CustomIcon name="ic:menu" color="red" />
      </Button>

      <Button icon outline>
        <CustomIcon name="ic:calling" color="red" />
      </Button>
    </div>

    <div class="hidden sm:flex items-center justify-center gap-6">
      <NuxtLink
        v-for="item in menuItems"
        :key="item.text"
        :to="item.to"
        class="flex items-center gap-2 text-body-3"
        active-class="menu-active-item text-primary"
      >
        <ClientOnly>
          <CustomIcon
            :name="item.icon"
            :class="{ 'md:hidden': item.mdIcon }"
            color="currentColor"
          />

          <CustomIcon
            v-if="item.mdIcon"
            :name="item.mdIcon"
            class="hidden md:inline"
            color="currentColor"
          />
        </ClientOnly>

        <span>{{ item.text }}</span>
      </NuxtLink>

      <Button class="hidden lg:flex gap-2 absolute left-20 md:left-41">
        <span> تماس </span>
        <CustomIcon name="ic:calling" color="currentColor" />
      </Button>
    </div>
  </header>
</template>

<style>
.menu-active-item {
  position: relative;
}

.menu-active-item::after {
  content: '';
  position: absolute;
  bottom: -8px;
  right: 24px;
  width: 5px;
  height: 5px;
  background-color: currentColor;
  border-radius: 100%;
}
</style>
