import React, { useState } from "react";
import "./App.css";

const menu = [
  { id: 1, name: "Cappuccino", price: 120, category: "Coffee", emoji: "☕" },
  { id: 2, name: "Cold Coffee", price: 150, category: "Coffee", emoji: "🧋" },
  { id: 3, name: "Chocolate Cake", price: 180, category: "Dessert", emoji: "🍰" },
  { id: 4, name: "Brownie", price: 100, category: "Dessert", emoji: "🍫" },
  { id: 5, name: "Veg Sandwich", price: 130, category: "Snacks", emoji: "🥪" },
  { id: 6, name: "French Fries", price: 110, category: "Snacks", emoji: "🍟" }
];

function App() {
  const [cart, setCart] = useState([]);
  const [name, setName] = useState("");

  const addToCart = (item) => {
    setCart(prev => {
      const found = prev.find(i => i.id === item.id);

      if (found) {
        return prev.map(i =>
          i.id === item.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }

      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev =>
      prev
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = async () => {
    if (!name.trim() || cart.length === 0) {
      alert("Enter your name and add items!");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:5000/api/orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            customerName: name,
            items: cart.map(({ name, price, quantity }) => ({
              name,
              price,
              quantity
            }))
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Order failed");
      }

      alert("Your order has been placed!");
      setCart([]);
      setName("");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div>
      <nav>
        <h2>☕ Cozy Cup</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
          <a href="#cart">Cart ({cart.length})</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div>
          <p className="tagline">WELCOME TO COZY CUP</p>
          <h1>Good Coffee.<br />Good Mood.</h1>
          <p>
            Freshly brewed coffee and delicious treats
            made with love.
          </p>
          <a href="#menu" className="hero-btn">
            Explore Menu
          </a>
        </div>
      </section>

      <section className="menu" id="menu">
        <h1>Our Menu</h1>
        <p>Something delicious for every mood.</p>

        <div className="menu-grid">
          {menu.map(item => (
            <div className="food-card" key={item.id}>
              <div className="food-emoji">{item.emoji}</div>
              <h3>{item.name}</h3>
              <p>{item.category}</p>
              <h3>₹{item.price}</h3>
              <button onClick={() => addToCart(item)}>
                Add to Cart +
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <h1>More than just coffee.</h1>
        <p>
          Cozy Cup is your little corner of happiness.
          Enjoy delicious food, fresh coffee and beautiful moments.
        </p>
      </section>

      <section className="cart" id="cart">
        <h1>Your Cart 🛒</h1>

        {cart.length === 0 ? (
          <p>Your cart is empty. Explore our menu!</p>
        ) : (
          cart.map(item => (
            <div className="cart-item" key={item.id}>
              <span>{item.name}</span>
              <span>
                <button onClick={() => removeFromCart(item.id)}>
                  -
                </button>
                {" "}{item.quantity}{" "}
                <button onClick={() => addToCart(item)}>
                  +
                </button>
              </span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))
        )}

        <h2>Total: ₹{total}</h2>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <button onClick={placeOrder}>
          Place Order
        </button>
      </section>

      <footer>
        <h2>☕ Cozy Cup Cafe</h2>
        <p>Made with love and coffee.</p>
        <p>© 2026 Cozy Cup. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;