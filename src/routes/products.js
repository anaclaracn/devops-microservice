const express = require('express');

const router = express.Router();

// Base de dados em memória (apenas para fins didáticos).
let products = [
  { id: 1, name: 'Notebook', price: 3500.0 },
  { id: 2, name: 'Mouse', price: 89.9 },
  { id: 3, name: 'Teclado', price: 199.9 },
];

// GET /api/products — lista todos os produtos
router.get('/', (req, res) => {
  res.json(products);
});

// GET /api/products/:id — retorna um produto específico
router.get('/:id', (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  res.json(product);
});

// POST /api/products — cria um novo produto
router.post('/', (req, res) => {
  const { name, price } = req.body;

  if (!name || price == null) {
    return res.status(400).json({ error: 'name and price are required' });
  }

  const product = {
    id: products.length + 1,
    name,
    price,
  };

  products.push(product);

  res.status(201).json(product);
});

module.exports = router;
