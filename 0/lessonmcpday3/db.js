import 'dotenv/config'
import { neon } from '@neondatabase/serverless'

if (!process.env.DATABASE_URL) {
  throw new Error('חסר DATABASE_URL בקובץ .env')
}

export const sql = neon(process.env.DATABASE_URL)