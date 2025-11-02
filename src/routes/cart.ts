import { Hono } from 'hono'

let cart: { [id: string]: number } = {}

const cartRoute = new Hono()

cartRoute.get('/', (c) => c.json(cart))

cartRoute.post('/', async (c) => {
  const { id } = await c.req.json()
  cart[id] = (cart[id] || 0) + 1
  return c.json({ message: 'Added to cart', cart })
})

export default cartRoute
