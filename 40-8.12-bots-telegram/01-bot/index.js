import { Bot } from 'grammy'

const bot = new Bot(process.env.BOT_TOKEN)

bot.command('moshe', (ctx) => {
  ctx.reply('שלום! אני  👋 ' + ctx.message.from.first_name)
//   console.log(ctx)
//   console.log("================================")
//   console.log(ctx.message)
//   console.log("================================")
//   console.log(ctx.message.chat)
})


bot.on('message:text', (ctx) => {
    console.log(ctx.message.text)
    ctx.reply('שלום! אני  👋 ' + ctx.message.from.first_name)
})
bot.start()
console.log('הבוט רץ...')