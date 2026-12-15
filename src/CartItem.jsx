import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './App.css';

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.items);

  const calculateTotalAmount = () => {
    let total = 0;
    cart.forEach((item) => {
      const cost = parseFloat(item.cost.substring(1));
      total += cost * item.quantity;
    });
    return total;
  };

  const calculateTotalCost = (item) => {
    return parseFloat(item.cost.substring(1)) * item.quantity;
  };

  const handleContinueShopping = (e) => {
    if (e) e.preventDefault();
    onContinueShopping(e);
  };

  const handleCheckoutShopping = (e) => {
    if (e) e.preventDefault();
    alert('Functionality to be added for future reference');
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  const totalQuantity = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="cart-container">
      <h1>Shopping Cart</h1>
      <p>Total Plants: {totalQuantity}</p>
      <h2>Total Cart Amount: ${calculateTotalAmount()}</h2>

      {cart.length === 0 ? (
        <div style={{ marginTop: 24 }}>
          <p>Your cart is empty.</p>
          <div className="cart-footer">
            <button className="get-started-button" onClick={handleContinueShopping}>
              Continue Shopping
            </button>
          </div>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div className="cart-item" key={item.name}>
              <img className="item-image" src={item.image} alt={item.name} />
              <div style={{ flex: 1 }}>
                <h3 className="item-name">{item.name}</h3>
                <p className="item-cost">{item.cost}</p>
                <p>Total: ${calculateTotalCost(item)}</p>
                <div className="cart-actions">
                  <button onClick={() => handleDecrement(item)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleIncrement(item)}>+</button>
                  <button className="cart-item-delete" onClick={() => handleRemove(item)}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}

          <div className="cart-footer">
            <button className="get-started-button" onClick={handleContinueShopping}>
              Continue Shopping
            </button>
            <button className="get-started-button" onClick={handleCheckoutShopping}>
              Checkout
            </button>
          </div>
          <p style={{ marginTop: 12, color: '#64748b' }}>
            Checkout: Coming Soon — Functionality to be added for future reference
          </p>
        </>
      )}
    </div>
  );
}

export default CartItem;
