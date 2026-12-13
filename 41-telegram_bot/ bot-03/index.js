import { Bot, InlineKeyboard } from 'grammy'
import { db } from './db.js'

const bot = new Bot(process.env.BOT_TOKEN)

bot.command('add', async (ctx) => {
  const text = ctx.match
  if (!text) {
    return ctx.reply('כתבו משימה אחרי הפקודה, למשל: /add לקנות חלב')
  }
  await db.query('INSERT INTO tasks (text) VALUES ($1)', [text])
  ctx.reply('נשמר ✅ ' + text)
})

bot.command('list', async (ctx) => {
  const result = await db.query('SELECT * FROM tasks ORDER BY id')
  if (result.rows.length === 0) {
    return ctx.reply('אין משימות 🎉')
  }
  for (const task of result.rows) {
    const icon = task.done ? '✅' : '⬜'
    const keyboard = new InlineKeyboard()
      .text('✅ בוצע', 'done:' + task.id)
      .text('🗑 מחק', 'delete:' + task.id)
    await ctx.reply(icon + ' ' + task.text, { reply_markup: keyboard })
  }
})

// a click on any button
bot.on('callback_query:data', async (ctx) => {
  // 'done:2' → ['done', '2']
  const parts = ctx.callbackQuery.data.split(':')
  const action = parts[0]
  const id = parts[1]

  // U = Update: marking a task as done
  if (action === 'done') {
    await db.query('UPDATE tasks SET done = true WHERE id = $1', [id])
    await ctx.editMessageText('✅ המשימה בוצעה')
    ctx.answerCallbackQuery({ text: 'כל הכבוד! 💪' })
  }

  // D = Delete: deleting a task
  if (action === 'delete') {
    await db.query('DELETE FROM tasks WHERE id = $1', [id])
    await ctx.editMessageText('🗑 המשימה נמחקה')
    ctx.answerCallbackQuery({ text: 'נמחק' })
  }
})

bot.start()
console.log('הבוט רץ...')