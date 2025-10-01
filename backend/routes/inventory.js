const express = require('express');
const Inventory = require('../models/inventory');
const router = express.Router();

// GET all inventory items
router.get('/', (req, res) => {
  try {
    const items = Inventory.getAll();
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch inventory items' });
  }
});

// GET single inventory item
router.get('/:id', (req, res) => {
  try {
    const item = Inventory.getById(req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch inventory item' });
  }
});

// POST new inventory item
router.post('/', (req, res) => {
  try {
    const { name, category, quantity, price, supplier, reorderLevel } = req.body;

    // Validation
    if (!name || !category || quantity === undefined || price === undefined) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const newItem = Inventory.create({
      name,
      category,
      quantity: parseInt(quantity),
      price: parseFloat(price),
      supplier: supplier || '',
      reorderLevel: parseInt(reorderLevel) || 0
    });

    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create inventory item' });
  }
});

// PUT update inventory item
router.put('/:id', (req, res) => {
  try {
    const { name, category, quantity, price, supplier, reorderLevel } = req.body;

    const updatedItem = Inventory.update(req.params.id, {
      name,
      category,
      quantity: quantity !== undefined ? parseInt(quantity) : undefined,
      price: price !== undefined ? parseFloat(price) : undefined,
      supplier,
      reorderLevel: reorderLevel !== undefined ? parseInt(reorderLevel) : undefined
    });

    if (!updatedItem) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.json(updatedItem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update inventory item' });
  }
});

// DELETE inventory item
router.delete('/:id', (req, res) => {
  try {
    const success = Inventory.delete(req.params.id);
    if (!success) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json({ message: 'Item deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete inventory item' });
  }
});

// GET search inventory items
router.get('/search/:query', (req, res) => {
  try {
    const results = Inventory.search(req.params.query);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: 'Search failed' });
  }
});

// GET all categories
router.get('/data/categories', (req, res) => {
  try {
    const categories = Inventory.getCategories();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

module.exports = router;