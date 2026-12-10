import { Bot, InlineKeyboard } from 'grammy'

const bot = new Bot(process.env.BOT_TOKEN)

bot.command('start', (ctx) => {
  const keyboard = new InlineKeyboard()
    .text('מה השעה 👆', 'time')
  ctx.reply('השעון שלך:', {
    reply_markup: keyboard
  })
})

bot.callbackQuery('time', (ctx) => {
  const time = new Date().toLocaleTimeString('he-IL')
  

  ctx.answerCallbackQuery({
    text: time,
    show_alert: true
  })
})

bot.start()
console.log('הבוט רץ...')