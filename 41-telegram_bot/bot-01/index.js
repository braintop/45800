import { Bot } from 'grammy'

const bot = new Bot(process.env.BOT_TOKEN)

bot.command('start', (ctx) => {
    ctx.reply('שלום ' + ctx.from.first_name + '! 👋')
})

bot.command('help', (ctx) => {
    ctx.reply('call yehuda 👋')
})
  
bot.on('message:text', (ctx) => {
    ctx.reply('כתבת: ' + ctx.message.text)
  })
  
bot.start()
console.log('הבוט רץ...')






