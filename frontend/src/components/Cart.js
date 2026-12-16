
import axios from "axios";
import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../App";

function Cart() {
  const { cart, updateQuantity, removeFromCart } =
    useContext(CartContext);

  const [message, setMessage] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);

  const grandTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const placeOrder = async () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const orderData = {
      products: cart.map((item) => ({
        productId: item.productId || item.id,
        productName: item.title,
        price: item.price,
        quantity: item.quantity
      })),
      totalAmount: grandTotal
    };

    try {
      setPlacingOrder(true);
      setMessage("");

      const response = await axios.post(
        "http://localhost:5001/orders",
        orderData
      );

      setMessage(response.data.message);

      // Clear cart after successful database save
      cart.forEach((item) => removeFromCart(item.id));

      alert("Order placed successfully!");

    } catch (error) {
      console.log(
        "Order error:",
        error.response?.data || error.message
      );

      setMessage("Order could not be saved. Please try again.");
    } finally {
      setPlacingOrder(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your Cart is Empty!</h2>
        <p>Add some products to your cart.</p>

        <Link to="/" className="continue-link">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1 className="page-title">Shopping Cart</h1>

      <div className="cart-list">
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <div className="cart-info">
              <h3>{item.title}</h3>

              <p>Price: ${item.price.toFixed(2)}</p>

              <p>
                Item Total: $
                {(item.price * item.quantity).toFixed(2)}
              </p>

              <div className="quantity-controls">
                <button
                  onClick={() => updateQuantity(item.id, -1)}
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => updateQuantity(item.id, 1)}
                >
                  +
                </button>
              </div>

              <button
                className="remove-button"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-total">
        <h2>Grand Total: ${grandTotal.toFixed(2)}</h2>

        <button
          onClick={placeOrder}
          disabled={placingOrder}
        >
          {placingOrder ? "Placing Order..." : "Place Order"}
        </button>

        {message && <p>{message}</p>}

        <br />

        <Link to="/" className="continue-link">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default Cart;
