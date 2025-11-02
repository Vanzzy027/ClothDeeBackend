import { Hono } from 'hono'
import { poolPromise } from '../db/db.js'

const addressRoute = new Hono()

addressRoute.post('/', async (c) => {
  const { username, address } = await c.req.json()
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
    .input('address', address)
    .query('INSERT INTO Addresses (user_id, address) VALUES (@user_id, @address)')

  return c.json({ message: 'Address saved' })
})

addressRoute.get('/all', async (c) => {
  const pool = await poolPromise
  const result = await pool.request().query(`
    SELECT Addresses.id, Users.username, Addresses.address, Addresses.created_at
    FROM Addresses
    JOIN Users ON Addresses.user_id = Users.id
  `)
  return c.json(result.recordset)
})


export default addressRoute
