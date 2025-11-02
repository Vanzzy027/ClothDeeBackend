import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { serveStatic } from '@hono/node-server/serve-static'
import { cors } from 'hono/cors'

import authRoute from './routes/auth.js'
import addressRoute from './routes/address.js'
import orderRoute from './routes/order.js'

const app = new Hono()

// Enable CORS
app.use(
  '/*',
  cors({
    origin: '*',
    allowMethods: ['POST', 'GET', 'PUT', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization'],
  })
)

// Serve static frontend files
app.use('/', serveStatic({ root: './public' }))

// Optional redirect to account.html
app.get('/', async (c) => {
  return c.redirect('/account.html')
})

// Mount API routes
app.route('/api/login', authRoute)
app.route('/api/address', addressRoute)
app.route('/api/order', orderRoute)

// Start server
serve(app, (info) => {
  console.log(`🚀 Server running at http://localhost:${info.port}`)
  console.log('CORS is enabled for all origins (*)')
})
