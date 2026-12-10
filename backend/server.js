const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 55000,
    category: "Electronics",
    emoji: "💻"
  },
  {
    id: 2,
    name: "Smartphone",
    price: 25000,
    category: "Electronics",
    emoji: "📱"
  },
  {
    id: 3,
    name: "Headphones",
    price: 2000,
    category: "Accessories",
    emoji: "🎧"
  },
  {
    id: 4,
    name: "Smart Watch",
    price: 3500,
    category: "Accessories",
    emoji: "⌚"
  },
  {
    id: 5,
    name: "Camera",
    price: 30000,
    category: "Electronics",
    emoji: "📷"
  },
  {
    id: 6,
    name: "Keyboard",
    price: 1500,
    category: "Accessories",
    emoji: "⌨️"
  }
];

app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", application: "ShopEase E-Commerce DevOps" });
});

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`ShopEase API running on port ${PORT}`);
});
