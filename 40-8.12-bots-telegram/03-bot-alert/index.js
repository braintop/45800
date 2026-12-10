import { Bot, InlineKeyboard } from 'grammy'

const bot = new Bot(process.env.BOT_TOKEN)

bot.command('start', (ctx) => {
  const keyboard = new InlineKeyboard()
    .text('לחץ עליי 👆', 'hello')
  ctx.reply('יש לי כפתור בשבילך:', {
    reply_markup: keyboard
  })
})

bot.callbackQuery('hello', (ctx) => {
  ctx.answerCallbackQuery({
    text: 'שלום! לחצת על הכפתור 🎉',
  })
})

bot.start()
console.log('הבוט רץ...')