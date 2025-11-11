import { Hono } from 'hono'
import { poolPromise } from '../db/db.js'

const authRoute = new Hono()

// --- LOGIN ROUTE ---
authRoute.post('/login', async (c) => {
  const { username, password } = await c.req.json()
  const pool = await poolPromise

  const result = await pool.request()
    .input('username', username)
    .input('password', password)
    .query('SELECT * FROM Users WHERE username = @username AND password = @password')

  if (result.recordset.length > 0) {
    return c.json({ message: 'Login successful', token: 'mock-token' })
  } else {
    return c.json({ message: 'Invalid credentials' }, 401)
  }
})

// --- REGISTER ROUTE ---
authRoute.post('/register', async (c) => {
  const { username, password } = await c.req.json()
  const pool = await poolPromise

  try {
    await pool.request()
      .input('username', username)
      .input('password', password)
      .query('INSERT INTO Users (username, password) VALUES (@username, @password)')

    return c.json({ message: 'User registered successfully' })
  } catch (err: unknown) {
    if (err instanceof Error) {
      console.error('Insert failed:', err.message)
      return c.json({ message: 'Registration failed', error: err.message }, 500)
    } else {
      console.error('Insert failed:', err)
      return c.json({ message: 'Registration failed', error: String(err) }, 500)
    }
  }
})

// --- GET ALL USERS ---
authRoute.get('/users', async (c) => {
  const pool = await poolPromise
  const result = await pool.request().query('SELECT id, username FROM Users')
  return c.json(result.recordset)
})

export default authRoute
