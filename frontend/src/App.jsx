
import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/products")
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load products");
        return response.json();
      })
      .then((data) => setProducts(data))
      .catch(() => setError("Could not connect to ShopEase server"))
      .finally(() => setLoading(false));
  }, []);

  const addToCart = (product) => {
    setCart((previous) => {
      const found = previous.find((item) => item.id === product.id);

      if (found) {
        return previous.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previous, { ...product, quantity: 1 }];
    });
  };

  const changeQuantity = (id, amount) => {
    setCart((previous) =>
      previous
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="app">
      <header>
        <h1>🛍️ ShopEase</h1>
        <div className="cart-badge">
          🛒 Cart: {cartCount}
        </div>
      </header>

      <section className="hero">
        <h2>Welcome to ShopEase!</h2>
        <p>Everything you need, all in one place.</p>
      </section>

      <main>
        <h2>Our Products</h2>

        {loading && <p>Loading products...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && !error && (
          <div className="products">
            {products.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="emoji">{product.emoji}</div>
                <h3>{product.name}</h3>
                <p>{product.category}</p>
                <h3>₹{product.price.toLocaleString("en-IN")}</h3>
                <button onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}

        <section className="shopping-cart">
          <h2>Your Shopping Cart</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty. Start shopping!</p>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <span>
                    {item.name} - ₹{item.price.toLocaleString("en-IN")}
                  </span>
                  <div>
                    <button onClick={() => changeQuantity(item.id, -1)}>
                      -
                    </button>
                    <strong> {item.quantity} </strong>
                    <button onClick={() => changeQuantity(item.id, 1)}>
                      +
                    </button>
                  </div>
                </div>
              ))}

              <h3>
                Total: ₹{total.toLocaleString("en-IN")}
              </h3>

              <button onClick={() => alert("Demo checkout successful!")}>
                Checkout Demo
              </button>
            </>
          )}
        </section>
      </main>

      <footer>
        <p>© 2026 ShopEase | E-Commerce DevOps Project</p>
      </footer>
    </div>
  );
}

export default App;
