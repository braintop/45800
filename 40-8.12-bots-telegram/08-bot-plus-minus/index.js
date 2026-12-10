import { Bot, InlineKeyboard } from 'grammy'

const bot = new Bot(process.env.BOT_TOKEN)

let count = 0
const keyboard = new InlineKeyboard().text('➕ הוסף 1', 'plus').text('➖ הפחת 1', 'minus')

bot.command('start', (ctx) => {
  ctx.reply('המונה: ' + count, { reply_markup: keyboard })
})

bot.callbackQuery('plus', (ctx) => {
  count = count + 1
  ctx.editMessageText('המונה: ' + count, { reply_markup: keyboard })
  ctx.answerCallbackQuery()
})
bot.callbackQuery('minus', (ctx) => {
  count = count - 1
  ctx.editMessageText('המונה: ' + count, { reply_markup: keyboard })
  ctx.answerCallbackQuery()
})


bot.start()
console.log('הבוט רץ...')