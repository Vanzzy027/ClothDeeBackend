// // src/index.ts
// import { Hono } from 'hono'
// import { serve } from '@hono/node-server'
// import authRoute from './authRoute.js' // adjust path if different
// //import { poolPromise } from '../db/db.js'

// const app = new Hono()

// // Root test route
// app.get('/', (c) => c.text('Server running ✅'))

// // Mount your auth routes here
// // All routes inside authRoute will now be prefixed with /auth
// app.route('/auth', authRoute)

// // Start the server
// serve(app, (info) => {
//   console.log(`🚀 Server running at http://localhost:${info.port}`)
// })


import { Hono } from 'hono'
import { poolPromise } from '../db/db.js'
//import  authRoute from './authRoute.js'

const authRoute = new Hono()

authRoute.post('/', async (c) => {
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

authRoute.get('/users', async (c) => {
  const pool = await poolPromise
  const result = await pool.request().query('SELECT id, username FROM Users')
  return c.json(result.recordset)
})


export default authRoute