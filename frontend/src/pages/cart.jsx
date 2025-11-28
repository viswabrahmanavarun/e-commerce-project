import { useState, useEffect } from "react";
import { useRouter } from "next/router";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [customerAddress, setCustomerAddress] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("cart")) || [];
    setCartItems(items);

    const savedAddress = JSON.parse(localStorage.getItem("customerAddress"));
    if (savedAddress) setCustomerAddress(savedAddress);
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const handleRemove = (index) => {
    const newCart = [...cartItems];
    newCart.splice(index, 1);
    setCartItems(newCart);
  };

  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );
  const platformFee = cartItems.length > 1 ? 0 : cartItems.length === 1 ? 20 : 0;
  const paymentFee = paymentMethod === "COD" ? 10 : 0;
  const grandTotal = total + platformFee + paymentFee;

  const handlePayment = (method) => {
    setPaymentMethod(method);
    if (method === "UPI") router.push("/upi");
    if (method === "COD") {
      if (!customerAddress) {
        alert("Please add your address first!");
        return;
      }
      const confirmed = confirm(
        `Deliver to:\n${customerAddress.firstName} ${customerAddress.fullName}\n${customerAddress.area}, ${customerAddress.street}\n${customerAddress.city} - ${customerAddress.pincode}, ${customerAddress.state}\nPhone: ${customerAddress.phone}\n\nConfirm COD?`
      );
      if (confirmed) router.push("/orderConfirmation");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto", position: "relative" }}>
      <h2>🛒 Your Cart</h2>

      {customerAddress && (
        <div style={{ border: "1px solid #28a745", padding: "10px", borderRadius: "5px", marginBottom: "20px" }}>
          <p><strong>{customerAddress.firstName} {customerAddress.fullName}</strong></p>
          <p>{customerAddress.area}, {customerAddress.street}</p>
          <p>{customerAddress.city} - {customerAddress.pincode}, {customerAddress.state}</p>
          <p>Phone: {customerAddress.phone}</p>
        </div>
      )}

      <button
        onClick={() => router.push("/address/Address")}
        style={{
          position: "absolute",
          top: "20px",
          right: "20px",
          padding: "10px 15px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Add Customer Address
      </button>

      {cartItems.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          {cartItems.map((item, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #ccc",
                borderRadius: "10px",
                padding: "15px",
                marginBottom: "15px",
                display: "flex",
                alignItems: "center",
                gap: "20px",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: "120px", height: "120px", objectFit: "contain" }}
                  />
                )}
                <div>
                  <h3>{item.name}</h3>
                  <p><strong>Brand:</strong> {item.brand}</p>
                  <p><strong>Price:</strong> ₹{Number(item.price).toFixed(2)}</p>
                  <p><strong>Size:</strong> {item.size ? String(item.size) : "-"}</p>
                  <p><strong>Quantity:</strong> {Number(item.quantity)}</p>
                  <p><strong>Subtotal:</strong> ₹{(Number(item.price) * Number(item.quantity)).toFixed(2)}</p>
                </div>
              </div>

              <button
                onClick={() => handleRemove(index)}
                style={{
                  padding: "8px 12px",
                  backgroundColor: "#dc3545",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Remove
              </button>
            </div>
          ))}

          <div style={{ borderTop: "2px solid #ddd", paddingTop: "20px", textAlign: "right" }}>
            <p>Subtotal: ₹{total.toFixed(2)}</p>
            <p>Platform Fee: ₹{platformFee.toFixed(2)}</p>
            {paymentMethod === "COD" && <p>COD Charge: ₹{paymentFee.toFixed(2)}</p>}
            <h3>Grand Total: ₹{grandTotal.toFixed(2)}</h3>
          </div>

          <div style={{ marginTop: "30px" }}>
            <h3>💳 Payment Options</h3>
            <div style={{ display: "flex", gap: "20px", marginTop: "15px" }}>
              <button
                onClick={() => handlePayment("UPI")}
                style={{
                  padding: "10px 20px",
                  backgroundColor: paymentMethod === "UPI" ? "#28a745" : "#ccc",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                UPI
              </button>

              <button
                onClick={() => handlePayment("COD")}
                style={{
                  padding: "10px 20px",
                  backgroundColor: paymentMethod === "COD" ? "#28a745" : "#ccc",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Cash on Delivery (+₹10)
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
