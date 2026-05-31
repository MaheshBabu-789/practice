import { Hono } from 'hono'

const app = new Hono()

app.get('/health', (c) => {
  return c.text('Hello Mahesh!')
})

export default app
