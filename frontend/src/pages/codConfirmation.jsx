"use client";
import { useRouter } from "next/navigation";

export default function CODConfirmation() {
  const router = useRouter();
  const customerAddress = JSON.parse(localStorage.getItem("customerAddress"));

  const handleConfirm = () => {
    // Here you can save order details if needed
    router.push("/orderConfirmation");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
      <h2>Cash on Delivery</h2>
      {customerAddress ? (
        <div style={{ border: "1px solid #ccc", borderRadius: "10px", padding: "15px", marginBottom: "20px" }}>
          <p><strong>Deliver To:</strong></p>
          <p>{customerAddress.fullName}</p>
          <p>{customerAddress.area}, {customerAddress.city}, {customerAddress.state} - {customerAddress.pincode}</p>
        </div>
      ) : (
        <p>Please add an address first.</p>
      )}
      <button
        onClick={handleConfirm}
        style={{ padding: "10px 20px", backgroundColor: "#ffc107", color: "black", border: "none", borderRadius: "5px", cursor: "pointer" }}
      >
        Confirm Order
      </button>
    </div>
  );
}
