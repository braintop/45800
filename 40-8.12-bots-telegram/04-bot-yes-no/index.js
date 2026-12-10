import { Bot, InlineKeyboard } from 'grammy'

const bot = new Bot(process.env.BOT_TOKEN)

bot.command('start', (ctx) => {
  const keyboard = new InlineKeyboard().text('👍 כן', 'yes').text('👎 לא', 'no').text('👀 לא ברור', 'maybe')
  
    
  ctx.reply('אתה אוהב פיצה?', { reply_markup: keyboard })
})

bot.callbackQuery('yes', (ctx) => {
  ctx.answerCallbackQuery()
  ctx.reply('גם אני! 🍕')
})

bot.callbackQuery('no', (ctx) => {
  ctx.answerCallbackQuery()
  ctx.reply('חבל... אולי המבורגר? 🍔')
})

bot.callbackQuery('maybe', (ctx) => {
  ctx.answerCallbackQuery()
  ctx.reply('we love moshe 🍔')
})


bot.start()
console.log('הבוט רץ...')