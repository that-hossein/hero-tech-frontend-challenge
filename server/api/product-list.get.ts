import { Product } from '../../types'

export default defineEventHandler(async (event) => {
  const products = await $fetch<Product[]>('/api/cache/product-list')

  const query = getQuery(event)

  const title =
    typeof query.title === 'string' ? query.title.toLowerCase() : null
  const categories =
    typeof query.category === 'string' || Array.isArray(query.category)
      ? Array.isArray(query.category)
        ? (query.category as string[])
        : [query.category]
      : null

  const sort =
    typeof query.sort === 'string' &&
    ['count_asc', 'count_desc', 'rate_asc', 'rate_desc'].includes(query.sort)
      ? query.sort.split('_')[0]
      : null

  const sortOrder = sort ? query.sort?.toString().split('_')[1] : 'asc'

  let response = products

  if (categories && categories.length) {
    response = response.filter((item) => categories.includes(item.category))
  }

  if (title) {
    response = response.filter((item) =>
      item.title.toLowerCase().includes(title)
    )
  }

  if (sort) {
    response.sort((a, b) => {
      if (sort === 'count') {
        return a.rating.count - b.rating.count
      } else if (sort === 'rate') {
        return a.rating.rate - b.rating.rate
      }

      return 0
    })

    if (sortOrder === 'desc') {
      response.reverse()
    }
  }

  return response
})
