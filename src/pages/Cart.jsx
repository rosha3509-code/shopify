import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart, increaseQty, decreaseQty, clearCart } = useContext(CartContext);

  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);

  // TOTAL PRICE
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // HANDLE PAYMENT
  const handlePayment = () => {
    setLoading(true);

    // simulate API payment delay
    setTimeout(() => {
      setLoading(false);
      setPaid(true);
      clearCart(); // empty cart after payment
    }, 2000);
  };

  // SUCCESS PAGE
  if (paid) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>✅ Payment Successful</h1>
        <h3>Thank you for your purchase 🎉</h3>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛒 Cart</h2>

      {cart.length === 0 ? (
        <h3>Your cart is empty</h3>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} style={{
              borderBottom: "1px solid #ccc",
              padding: "10px"
            }}>
              <h4>{item.title}</h4>
              <p>Price: ${item.price}</p>

              <div>
                <button onClick={() => decreaseQty(item.id)}>➖</button>
                <span style={{ margin: "0 10px" }}>{item.qty}</span>
                <button onClick={() => increaseQty(item.id)}>➕</button>
              </div>

              <p>Subtotal: ${(item.price * item.qty).toFixed(2)}</p>
            </div>
          ))}

          <h2>Total: ${total.toFixed(2)}</h2>

          <button
            onClick={handlePayment}
            disabled={loading}
            style={{
              padding: "10px 20px",
              background: "green",
              color: "white",
              border: "none",
              cursor: "pointer"
            }}
          >
            {loading ? "Processing..." : "Pay Now 💳"}
          </button>
        </>
      )}
    </div>
  );
}