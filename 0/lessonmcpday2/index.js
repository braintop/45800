import { McpServer } from '@modelcontextprotocol/server'
import { serveStdio } from '@modelcontextprotocol/server/stdio'
import { z } from 'zod'

const API = 'http://localhost:4000'

function answer(text) {
  return { content: [{ type: 'text', text: text }] }
}

function fail(text) {
  return { isError: true, content: [{ type: 'text', text: text }] }
}

function createServer() {
  const server = new McpServer({ name: 'customers', version: '1.0.0' })

  server.registerTool(
    'get_customers',
    { description: 'Returns the list of all customers' },
    async () => {
      const res = await fetch(API + '/customers')
      const customers = await res.json()
      return answer(JSON.stringify(customers))
    }
  )

  server.registerTool(
    'get_customer',
    {
      description: 'Returns one customer by id',
      inputSchema: z.object({ id: z.number() })
    },
    async ({ id }) => {
      const res = await fetch(API + '/customers/' + id)
      if (!res.ok) return fail('אין לקוח עם המספר ' + id)
      const customer = await res.json()
      return answer(JSON.stringify(customer))
    }
  )

  return server
}

serveStdio(createServer)
console.error('השרת רץ...')