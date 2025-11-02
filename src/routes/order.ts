import { Hono } from 'hono'
import { poolPromise } from '../db/db.js'

const orderRoute = new Hono()

orderRoute.post('/', async (c) => {
  const { username, cart, total } = await c.req.json()
  const pool = await poolPromise

  const user = await pool.request()
    .input('username', username)
    .query('SELECT id FROM Users WHERE username = @username')

  if (user.recordset.length === 0) {
    return c.json({ message: 'User not found' }, 404)
  }

  const userId = user.recordset[0].id

  await pool.request()
    .input('user_id', userId)
    .input('cart', JSON.stringify(cart))
    .input('total', total)
    .query('INSERT INTO Orders (user_id, cart, total) VALUES (@user_id, @cart, @total)')

  return c.json({ message: 'Order placed' })
})

orderRoute.get('/all', async (c) => {
  const pool = await poolPromise
  const result = await pool.request().query(`
    SELECT Orders.id, Users.username, Orders.cart, Orders.total, Orders.created_at
    FROM Orders
    JOIN Users ON Orders.user_id = Users.id
  `)
  return c.json(result.recordset)
})


export default orderRoute
