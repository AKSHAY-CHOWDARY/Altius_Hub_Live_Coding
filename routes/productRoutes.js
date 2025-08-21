const express = require('express')
const Product = require('../models/Product')
const { auth, requireRole } = require('../middleware/auth')

const router = express.Router()

// GET /api/products
router.get('/', async (req, res) => {
  try {
    const list = await Product.find()
    res.json(list)
  } catch (e) {
    res.status(500).json({ message: 'Failed to fetch products' })
  }
})
// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const item = await Product.findById(req.params.id)
    if (!item) return res.status(404).json({ message: 'Product not found' })
    res.json(item)
  } catch (e) {
    res.status(400).json({ message: 'No product with such ID' })
  }
})

// POST /api/products
router.post('/', auth, async (req, res) => {
  try {
    const { name, price, description } = req.body || {}
    if (!name) return res.status(400).json({ message: 'Name is required' })
    const obj = await Product.create({ name, price: Number(price) || 0, description: description || '', createdBy: req.user.id })
    res.status(201).json(obj)
  } catch (e) {
    res.status(500).json({ message: 'Could not create Products' })
  }
})

// PUT /api/products/:id
router.put('/:id', auth, async (req, res) => {
  try {
    const { name, price, description } = req.body || {}
    const update = {}
    if (name !== undefined) update.name = name
    if (price !== undefined) update.price = Number(price)
    if (description !== undefined) update.description = description
    const obj = await Product.findByIdAndUpdate(req.params.id, update, { new: true })
    if (!obj) return res.status(404).json({ message: 'not found' })
    res.json(obj)
  } catch (e) {
    res.status(400).json({ message: 'Update failed' })
  }
})

// DELETE /api/products/:id
router.delete('/:id', auth, requireRole('admin'), async (req, res) => {
  try {
    const obj = await Product.findByIdAndDelete(req.params.id)
    if (!obj) return res.status(404).json({ message: 'not found' })
    res.json({ ok: true })
  } catch (e) {
    res.status(400).json({ message: 'Delete failed' })
  }
})

module.exports = router


