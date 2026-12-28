// Create REST API for 100 products with id, name, price, description
// Implements GET, POST, PUT and DELETE requests with validation, filtering, and pagination.

import express from 'express';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

const products = [];
for (let i = 1; i <= 100; i++) {
  products.push({
    id: i,
    name: `Product ${i}`,
    price: i * 100,
    description: `This is the description of Product ${i}`
  });
}

// Monotonic ID counter prevents ID collisions after deletions
let nextId = 101;

// Root API guide
app.get('/', (req, res) => {
  res.json({
    message: '100 Products REST API is running',
    totalProducts: products.length,
    endpoints: {
      list: 'GET /products (supports ?search=&minPrice=&maxPrice=&page=&limit=)',
      getOne: 'GET /products/:id',
      create: 'POST /products',
      update: 'PUT /products/:id',
      remove: 'DELETE /products/:id'
    }
  });
});

// GET all products (with optional search, price range, and pagination)
app.get('/products', (req, res) => {
  let result = products;
  const { search, minPrice, maxPrice, page, limit } = req.query;

  if (typeof search === 'string' && search.trim()) {
    const keyword = search.trim().toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(keyword) ||
        p.description.toLowerCase().includes(keyword)
    );
  }

  if (minPrice !== undefined) {
    const min = Number(minPrice);
    if (Number.isNaN(min) || min < 0) {
      return res.status(400).json({ error: 'minPrice must be a non-negative number' });
    }
    result = result.filter((p) => p.price >= min);
  }

  if (maxPrice !== undefined) {
    const max = Number(maxPrice);
    if (Number.isNaN(max) || max < 0) {
      return res.status(400).json({ error: 'maxPrice must be a non-negative number' });
    }
    result = result.filter((p) => p.price <= max);
  }

  const total = result.length;

  // Apply pagination only when page or limit is specified
  if (page !== undefined || limit !== undefined) {
    const pageNum = Math.max(1, Number.parseInt(page || '1', 10) || 1);
    const limitNum = Math.max(1, Math.min(100, Number.parseInt(limit || '20', 10) || 20));
    const start = (pageNum - 1) * limitNum;
    const paginated = result.slice(start, start + limitNum);

    return res.json({
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum),
      data: paginated
    });
  }

  res.json(result);
});

// GET single product by ID
app.get('/products/:id', (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'Invalid product ID' });
  }

  const product = products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  res.json(product);
});

// POST — Add a new product
app.post('/products', (req, res) => {
  const { name, price, description } = req.body ?? {};

  if (!name || typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'Product "name" is required' });
  }

  const numericPrice = Number(price);
  if (price === undefined || Number.isNaN(numericPrice) || numericPrice < 0) {
    return res.status(400).json({ error: 'Product "price" must be a non-negative number' });
  }

  const newProduct = {
    id: nextId++,
    name: name.trim(),
    price: numericPrice,
    description: typeof description === 'string' && description.trim()
      ? description.trim()
      : `Description for ${name.trim()}`
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT — Update a product (supports partial updates safely)
app.put('/products/:id', (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'Invalid product ID' });
  }

  const product = products.find((p) => p.id === id);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  const { name, price, description } = req.body ?? {};

  if (name === undefined && price === undefined && description === undefined) {
    return res.status(400).json({ error: 'Provide at least one field (name, price, description) to update' });
  }

  if (name !== undefined) {
    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ error: 'Product "name" must be a non-empty string' });
    }
    product.name = name.trim();
  }

  if (price !== undefined) {
    const numericPrice = Number(price);
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      return res.status(400).json({ error: 'Product "price" must be a non-negative number' });
    }
    product.price = numericPrice;
  }

  if (description !== undefined) {
    product.description = String(description).trim();
  }

  res.json(product);
});

// DELETE — Delete a product
app.delete('/products/:id', (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'Invalid product ID' });
  }

  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }

  const [deletedProduct] = products.splice(index, 1);

  res.json({
    message: 'Product deleted successfully',
    product: deletedProduct
  });
});

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

// Error handler (including malformed JSON)
app.use((err, req, res, _next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }
  console.error('Unhandled error:', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
