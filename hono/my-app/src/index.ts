import { serve } from '@hono/node-server'
import { Hono, type Context } from 'hono'

const app = new Hono()

// Global middleware
app.use('*', async (c, next) => {
  console.log(c.req.method, c.req.path)
  await next()
})

// Auth middleware
const auth = async (c: Context, next: () => Promise<void>) => {
  const token = c.req.header('authorization')

  if (!token) {
    return c.json({ error: 'Unauthorized' }, 401)
  }

  await next()
}

// Routes
app.get('/', (c) => c.text('Hello'))

app.get('/users', auth, (c) => {
  return c.json({ users: [] })
})

app.post('/users', auth, async (c) => {
  const body = await c.req.json()
  return c.json({ received: body })
})

// Error handler
app.onError((err, c) => {
  return c.json({ error: err.message }, 500)
})

// Start server
serve({ fetch: app.fetch, port: 3000 }, () => {
  console.log('Server running on http://localhost:3000')
})


/*
import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
*/


/*
import {serve} from '@hono/node-server'
import {Hono} from 'hono'
const app=new hono()
app.get('/',(c)=>{
    return c.text("hello world");
})
app.get('/hello',(c)=>{
    return c.json({message:"hello backend developer"})
})
app.get('/users',(c)=>{
    return c.json({users:[]})
})
app.post("/users",async (c)=>{
    const body= await c.req.json()
    return c.json({received:body})
})
app.put('/users/:id',async (c)=>{
    const id= await c.req.param('id')
    return c.json({receivedid:id})
})
app.delete('/users/:id',async (c)=>{
    const id=await c.req.param('id')
    return c.json({deletedid:id})
})
serve({fetch:app.fetch,},()=>{
    console.log("server is running on http:/localhost:3000")
})
*/