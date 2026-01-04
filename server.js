const express = require("express");
const app = express();
const PORT = 3000;

const products = [
  { id: 1, name: "Laptop", price: 1500, quantity: 5 },
  { id: 2, name: "Telefon", price: 900, quantity: 10 },
  { id: 3, name: "Planşet", price: 600, quantity: 7 },
  { id: 4, name: "Monitor", price: 400, quantity: 8 },
  { id: 5, name: "Klaviatura", price: 50, quantity: 20 },
  { id: 6, name: "Mouse", price: 30, quantity: 25 },
  { id: 7, name: "Printer", price: 350, quantity: 4 },
  { id: 8, name: "Kamera", price: 800, quantity: 6 },
  { id: 9, name: "Qulaqlıq", price: 120, quantity: 15 },
  { id: 10, name: "Smart saat", price: 250, quantity: 9 }
];

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Məhsul tapılmadı" });
  }

  res.json(product);
});

app.get("/products-pagination", (req, res) => {
  const limit = parseInt(req.query.limit) || 5;
  const offset = parseInt(req.query.offset) || 0;

  const paginatedProducts = products.slice(offset, offset + limit);

  res.json({
    total: products.length,
    limit: limit,
    offset: offset,
    products: paginatedProducts
  });
});

app.listen(PORT, () => {
  console.log(`Server işləyir: http://localhost:${PORT}`);
});
