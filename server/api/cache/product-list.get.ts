export default defineEventHandler(async (event) => {
  return await cachedEventHandler(
    async () => {
      const products = await $fetch('https://fakestoreapi.com/products')
      return products
    },
    {
      maxAge: 60 // seconds
    }
  )(event)
})
