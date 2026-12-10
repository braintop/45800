import { Bot } from 'grammy'

const bot = new Bot(process.env.BOT_TOKEN)

bot.command('start', (ctx) => {
  ctx.reply('שלום! אני הבוט הראשון שלי 👋')
})

bot.start()
console.log('הבוט רץ...')