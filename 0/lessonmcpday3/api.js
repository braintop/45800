import express from 'express'
import { sql } from './db.js'

const app = express()
app.use(express.json())

// כל הלקוחות
app.get('/customers', async (req, res) => {
  const rows = await sql`SELECT * FROM customers ORDER BY id`
  res.json(rows)
})

// לקוח אחד
app.get('/customers/:id', async (req, res) => {
  const { id } = req.params
  const rows = await sql`
    SELECT * FROM customers WHERE id = ${id}`
  if (rows.length === 0)
    return res.status(404).json({ error: 'not found' })
  res.json(rows[0])
})

// לקוח חדש
app.post('/customers', async (req, res) => {
  const { name, email, city } = req.body
  if (!name || !email || !city) {
    return res.status(400).json({ error: 'missing data' })
  }
  const rows = await sql`
    INSERT INTO customers (name, email, city)
    VALUES (${name}, ${email}, ${city})
    RETURNING *`
  res.status(201).json(rows[0])
})

// עדכון לקוח
app.patch('/customers/:id', async (req, res) => {
  const { id } = req.params
  const { name, email, city } = req.body
  const rows = await sql`
    UPDATE customers SET
      name = COALESCE(${name}, name),
      email = COALESCE(${email}, email),
      city = COALESCE(${city}, city)
    WHERE id = ${id}
    RETURNING *`
  if (rows.length === 0)
    return res.status(404).json({ error: 'not found' })
  res.json(rows[0])
})

// מחיקת לקוח
app.delete('/customers/:id', async (req, res) => {
  const { id } = req.params
  const rows = await sql`
    DELETE FROM customers WHERE id = ${id} RETURNING *`
  if (rows.length === 0)
    return res.status(404).json({ error: 'not found' })
  res.json(rows[0])
})

// כל שגיאה מהמסד מגיעה לכאן
app.use((err, req, res, next) => {
  console.error(err.message)
  res.status(500).json({ error: 'database error' })
})

app.listen(4000, (error) => {
  if (error)
    return console.error('ה-API לא עלה:', error.message)
  console.log('ה-API רץ: http://localhost:4000/customers')
})