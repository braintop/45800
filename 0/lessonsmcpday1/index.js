import { McpServer } from '@modelcontextprotocol/server'
import { serveStdio } from '@modelcontextprotocol/server/stdio'
import { z } from 'zod'

function answer(text) {
  return { content: [{ type: 'text', text: text }] }
}

function createServer() {
  const server = new McpServer({ name: 'my-tools', version: '1.0.0' })

  server.registerTool(
    'say_hello',
    { description: 'Says hello to the user' },
    async () => {
      return answer('שלום! אני הכלי הראשון שלך')
    }
  )

  server.registerTool(
    'roll_dice',
    { description: 'Rolls a dice and returns a number from 1 to 6' },
    async () => {
      const number = Math.floor(Math.random() * 6) + 1
      return answer('יצא לך: ' + number)
    }
  )

  server.registerTool(
    'greet',
    {
      description: 'Says hello to a person by name',
      inputSchema: z.object({ name: z.string() })
    },
    async ({ name }) => {
      return answer('שלום ' + name + '!')
    }
  )

  server.registerTool(
    'add_numbers',
    {
      description: 'Adds two numbers',
      inputSchema: z.object({ a: z.number(), b: z.number() })
    },
    async ({ a, b }) => {
      const sum = a + b
      return answer('התוצאה: ' + sum)
    }
  )

  server.registerTool(
    'about_me',
    { description: 'Tells who built this server' },
    async () => {
      return answer('שמי דנה, ואני לומדת לבנות כלים ל-AI')
    }
  )

  server.registerTool(
    'flip_coin',
    { description: 'Flips a coin: heads or tails' },
    async () => {
      const number = Math.floor(Math.random() * 2)
      if (number === 0) {
        return answer('יצא עץ')
      }
      return answer('יצא פלי')
    }
  )

  server.registerTool(
    'double_number',
    {
      description: 'Doubles a number',
      inputSchema: z.object({ number: z.number() })
    },
    async ({ number }) => {
      const result = number * 2
      return answer('התוצאה: ' + result)
    }
  )


  server.registerTool(
    'shekel_to_dollar',
    {
      description: 'Converts shekels to dollars',
      inputSchema: z.object({ shekels: z.number() })
    },
    async ({ shekels }) => {
      const dollars = shekels / 3.5
      const short = dollars.toFixed(2)
      return answer(shekels + ' שקלים הם ' + short + ' דולר')
    }
  )

  server.registerTool(
    'full_name',
    {
      description: 'Joins a first name and a last name',
      inputSchema: z.object({
        first: z.string(),
        last: z.string()
      })
    },
    async ({ first, last }) => {
      return answer('השם המלא: ' + first + ' ' + last)
    }
  )
  server.registerTool(
    'can_ride',
    {
      description: 'Checks the height for a ride',
      inputSchema: z.object({ height: z.number() })
    },
    async ({ height }) => {
      if (height >= 120) {
        return answer('אפשר לעלות על הרכבת!')
      }
      const missing = 120 - height
      return answer('חסרים ' + missing + ' סנטימטרים')
    }
  )

  server.registerTool(
    'say_bye',
    {
      description: 'Says goodbye to a person by name',
      inputSchema: z.object({ name: z.string() })
    },
    async ({ name }) => {
      return answer('להתראות ' + name)
    }
  )

  server.registerTool(
    'split_bill',
    {
      description: 'Splits a bill with a tip',
      inputSchema: z.object({
        bill: z.number(),
        tipPercent: z.number(),
        people: z.number()
      })
    },
    async ({ bill, tipPercent, people }) => {
      const tip = bill * tipPercent / 100
      const total = bill + tip
      const each = total / people
      return answer('כל אחד משלם: ' + each.toFixed(2))
    }
  )

  return server
}
serveStdio(createServer)
console.error('השרת רץ...')