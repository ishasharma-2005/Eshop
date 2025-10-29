import React from 'react';
import './Cart.css';

function Cart() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleBuy = () => {
    alert("Thank you for your purchase!");
    localStorage.removeItem('cart');
    window.location.reload();
  };

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} width="80" />
              <div>
                <h4>{item.title}</h4>
                <p>Qty: {item.quantity}</p>
                <p>₹{(item.price * item.quantity).toFixed(2)}</p>
              </div>
            </div>
          ))}
          <h3>Total: ₹{total.toFixed(2)}</h3>
          <button onClick={handleBuy}>Buy Now</button>
        </>
      )}
    </div>
  );
}

export default Cart;
