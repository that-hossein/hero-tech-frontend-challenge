import { Product } from '../../types'

export default defineEventHandler(async () => {
  const products = await $fetch<Product[]>('/api/cache/product-list')

  const categoryObject = products.reduce((result, item) => {
    const category = item.category

    category in result ? result[category]++ : (result[category] = 1)

    return result
  }, {} as Record<string, number>)

  const categories = Object.entries(categoryObject).map(([title, count]) => {
    return { title, count }
  })

  return categories
})
