import express from 'express'
const app = express()
app.use(express.json())

const customers = [
  { id: 1, name: 'דנה', email: 'dana@example.com', city: 'חיפה' },
  { id: 2, name: 'נועם', email: 'noam@example.com', city: 'תל אביב' },
  { id: 3, name: 'מאיה', email: 'maya@example.com', city: 'חיפה' }
]
let nextCustomerId = 4

// כל הלקוחות
app.get('/customers', (req, res) => {
  res.json(customers)
})

// לקוח אחד
app.get('/customers/:id', (req, res) => {
  const id = Number(req.params.id)
  const customer = customers.find(c => c.id === id)
  if (!customer) return res.status(404).json({ error: 'not found' })
  res.json(customer)
})

// לקוח חדש
app.post('/customers', (req, res) => {
  const { name, email, city } = req.body
  if (!name || !email || !city) {
    return res.status(400).json({ error: 'missing data' })
  }
  const customer = { id: nextCustomerId++, name, email, city }
  customers.push(customer)
  res.status(201).json(customer)
})

// עדכון לקוח
app.patch('/customers/:id', (req, res) => {
  const id = Number(req.params.id)
  const customer = customers.find(c => c.id === id)
  if (!customer) return res.status(404).json({ error: 'not found' })
  const { name, email, city } = req.body
  if (name !== undefined) customer.name = name
  if (email !== undefined) customer.email = email
  if (city !== undefined) customer.city = city
  res.json(customer)
})

// מחיקת לקוח
app.delete('/customers/:id', (req, res) => {
  const id = Number(req.params.id)
  const index = customers.findIndex(c => c.id === id)
  if (index === -1) return res.status(404).json({ error: 'not found' })
  const deleted = customers.splice(index, 1)[0]
  res.json(deleted)
})

app.listen(4000, (error) => {
  if (error) return console.error('ה-API לא עלה:', error.message)
  console.log('ה-API רץ: http://localhost:4000/customers')
})