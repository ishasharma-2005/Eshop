import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://fakestoreapi.com/products/categories')
      .then(res => res.json())
      .then(json => setCategories(json));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn'); // or your token key
    navigate('/login'); // redirect to login page
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">MyStore</Link>

      <div className="nav-categories">
        <Link to="/">Home</Link>
        {categories.map(cat => (
          <Link key={cat} to={`/category/${cat}`}>
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </Link>
        ))}
      </div>

      <div className="nav-actions">
        <Link to="/cart" className="cart-icon">🛒</Link>
        <button className="logout-button" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
