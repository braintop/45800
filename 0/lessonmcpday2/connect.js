import fs from 'node:fs'
import path from 'node:path'

// הנתיב המלא אל index.js במחשב הזה
const file = path.resolve('index.js')

// ההגדרות: שם השרת, והפקודה שמפעילה אותו
const server = { command: 'node', args: [file] }

function save(name, settings) {
  const config = { mcpServers: { customers: settings } }
  fs.writeFileSync(name, JSON.stringify(config, null, 2))
  console.log('נוצר הקובץ ' + name)
}

fs.mkdirSync('.cursor', { recursive: true })
// בשביל Cursor
save('.cursor/mcp.json', server)
// בשביל VS Code
save('.mcp.json', { type: 'stdio', ...server, tools: ['*'] })