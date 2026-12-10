import { Bot, Keyboard } from 'grammy'

const bot = new Bot(process.env.BOT_TOKEN)

const menu = new Keyboard()
  .text('😀 בדיחה').text('🎲 קובייה').row()
  .text('❓ עזרה')
  .resized()

bot.command('start', (ctx) => {
  ctx.reply('בחרו מהתפריט למטה 👇', { reply_markup: menu })
})

bot.hears('😀 בדיחה', (ctx) => {
  ctx.reply('למה המתכנת הלך לישון? כי היה לו באג בעיניים 😴')
})

bot.hears('🎲 קובייה', (ctx) => {
  const number = Math.floor(Math.random() * 6) + 1
  ctx.reply('יצא לך: ' + number)
})

bot.hears('❓ עזרה', (ctx) => {
  ctx.reply('לחצו על אחד הכפתורים בתפריט למטה')
})

bot.start()
console.log('הבוט רץ...')