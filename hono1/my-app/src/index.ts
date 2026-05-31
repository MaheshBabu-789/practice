import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { sign, verify } from 'hono/jwt'


const app = new Hono()
const JWT_SECRET = 'my_super_secret_key'


// Global middleware
app.use('*', async (c, next) => {
  console.log(c.req.method, c.req.path)
  await next()
})

// Auth middleware
const auth = async (c, next) => {
  const token = c.req.header('authorization')
  if (!token) {
    return c.json({ error: 'Unauthorized' }, 401)
  }
  await next()
}

// Routes

let users = [
  { id: 1, name: 'Mahesh', password: '1234' },
]

/* =========================
   LOGIN ROUTE (Generate JWT)
========================= */

app.post('/login', async (c) => {
  const { name, password } = await c.req.json()

  const user = users.find(
    (u) => u.name === name && u.password === password
  )

  if (!user) {
    return c.json({ error: 'Invalid credentials' }, 401)
  }

  // Create token
  const token = await sign(
    { id: user.id, name: user.name },
    JWT_SECRET
  )

  return c.json({ token })
})

// GET
app.get('/', (c) => {
  return c.text('hi')
})

// GET /hello
app.get('/hello', (c) => {
  return c.json({ message: 'hello backend developer' })
})

// GET /users
app.get('/users', auth, (c) => {
  return c.json({ users: [] })
})

// POST /users
app.post('/users', auth, async (c) => {
  const body = await c.req.json()
  return c.json({ received: body })
})

// PUT /users/:id
app.put('/users/:id', async (c) => {
  const id = c.req.param('id')
  return c.json({ receivedId: id })
})

// DELETE /users/:id
app.delete('/users/:id', async (c) => {
  const id = c.req.param('id')
  return c.json({ deletedId: id })
})

// Error handler
app.onError((err, c) => {
  return c.json({ error: err.message }, 500)
})

// Start server
serve({ fetch: app.fetch, port: 3000 }, () => {
  console.log('Server running on http://localhost:3000')
})
