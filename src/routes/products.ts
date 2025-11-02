import { Hono } from 'hono'

const productRoute = new Hono()

const products = [
  {
    id: "1",
    name: "Gold Necklace",
    brand: "Dee Luxe",
    price: 3000,
    preview: "/images/gold-necklace.jpg",
    description: "Elegant gold necklace for special occasions",
    photos: ["/images/gold-necklace.jpg"]
  },
  {
    id: "2",
    name: "Silver Ring",
    brand: "Dee Luxe",
    price: 1500,
    preview: "/images/silver-ring.jpg",
    description: "Stylish silver ring with blue stone",
    photos: ["/images/silver-ring.jpg"]
  }
]

productRoute.get('/', (c) => c.json(products))

productRoute.get('/:id', (c) => {
  const product = products.find(p => p.id === c.req.param('id'))
  return product ? c.json(product) : c.notFound()
})

export default productRoute
