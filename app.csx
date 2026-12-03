* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  scroll-behavior: smooth;
}

body {
  font-family: Arial, sans-serif;
  background: #faf5ef;
  color: #38251c;
}

nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 22px 8%;
  background: #fffaf4;
  position: sticky;
  top: 0;
  z-index: 10;
}

nav h2 {
  color: #75452d;
}

nav a {
  text-decoration: none;
  color: #38251c;
  margin-left: 25px;
  font-weight: bold;
}

.hero {
  min-height: 480px;
  display: flex;
  align-items: center;
  padding: 70px 10%;
  background: linear-gradient(
    90deg,
    #38251c,
    #805b43
  );
  color: white;
}

.hero h1 {
  font-size: 65px;
  margin: 20px 0;
}

.hero p {
  font-size: 18px;
  line-height: 1.7;
}

.tagline {
  letter-spacing: 4px;
}

.hero-btn {
  display: inline-block;
  margin-top: 30px;
  padding: 14px 28px;
  background: #e8bd91;
  color: #38251c;
  text-decoration: none;
  border-radius: 5px;
  font-weight: bold;
}

.menu {
  padding: 70px 8%;
  text-align: center;
}

.menu h1 {
  font-size: 38px;
  margin-bottom: 15px;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
  margin-top: 40px;
}

.food-card {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 15px #00000010;
  transition: 0.3s;
}

.food-card:hover {
  transform: translateY(-7px);
}

.food-emoji {
  font-size: 55px;
  margin-bottom: 15px;
}

.food-card h3 {
  margin: 12px;
}

.food-card p {
  color: #947c6d;
}

button {
  border: none;
  padding: 12px 20px;
  background: #75452d;
  color: white;
  border-radius: 5px;
  cursor: pointer;
  margin-top: 12px;
}

button:hover {
  background: #a36b48;
}

.about {
  background: #ead9c8;
  padding: 80px 15%;
  text-align: center;
  line-height: 2;
}

.cart {
  padding: 70px 10%;
  text-align: center;
}

.cart h1 {
  margin-bottom: 25px;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 600px;
  margin: 15px auto;
  padding: 15px;
  background: white;
  border-radius: 8px;
}

.cart input {
  display: block;
  width: 280px;
  padding: 13px;
  margin: 20px auto;
  border: 1px solid #bba797;
  border-radius: 5px;
}

footer {
  background: #38251c;
  color: white;
  text-align: center;
  padding: 35px;
  line-height: 2;
}

@media (max-width: 768px) {
  nav {
    flex-direction: column;
    gap: 15px;
  }

  nav a {
    margin: 8px;
  }

  .hero h1 {
    font-size: 42px;
  }

  .menu-grid {
    grid-template-columns: 1fr;
  }

  .cart-item {
    gap: 10px;
    flex-wrap: wrap;
  }
}