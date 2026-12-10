import { Bot } from 'grammy'
import { db } from './db.js'
import dotenv from 'dotenv'
dotenv.config()

const bot = new Bot(process.env.BOT_TOKEN)

// C = Create: adding a task
bot.command('add', async (ctx) => {
  const text = ctx.match
  console.log(text)
  if (!text) {
    return ctx.reply('כתבו משימה אחרי הפקודה, למשל: /add לקנות חלב')
  }
  await db.query('INSERT INTO tasks (text) VALUES ($1)', [text])
  ctx.reply('נשמר ✅ ' + text)
})

bot.start()
console.log('הבוט רץ...')