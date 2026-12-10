import { db } from './db.js'

await db.query(`
  CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    text TEXT NOT NULL,
    done BOOLEAN DEFAULT false
  )
`)

console.log('הטבלה tasks מוכנה ✅')
await db.end()