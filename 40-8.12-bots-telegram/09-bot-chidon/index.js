import { Bot, InlineKeyboard } from 'grammy'

const bot = new Bot(process.env.BOT_TOKEN)

let count = 0
const keyboard = new InlineKeyboard().text('ירושלים', 'right').text('תל אביב', 'wrong').text('באר שבע', 'wrong')

bot.command('start', (ctx) => {
  ctx.reply('מה עיר הבירה של ישראל: בחרו מהתפריט למטה 👇', { reply_markup: keyboard })
})
bot.callbackQuery('right', (ctx) => {
  ctx.reply('נכון! עיר הבירה של ישראל היא ירושלים')
})
bot.callbackQuery('wrong', (ctx) => {
  ctx.reply('לא נכון! עיר הבירה של ישראל היא ירושלים')
})

bot.start()
console.log('הבוט רץ...')