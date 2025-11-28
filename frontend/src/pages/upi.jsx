"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function UPI() {
  const router = useRouter();
  const [upiId, setUpiId] = useState("");

  const handleApply = () => {
    if (!upiId) return alert("Please enter your UPI ID");
    // Save UPI ID in localStorage if needed
    localStorage.setItem("upiId", upiId);
    // Redirect to external UPI app or show placeholder
    window.location.href = `upi://pay?pa=${upiId}&pn=Customer&am=0`;
    // Or if just a placeholder, redirect to order confirmation
    // router.push("/orderConfirmation");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h2>Enter UPI ID</h2>
      <input
        type="text"
        placeholder="example@upi"
        value={upiId}
        onChange={(e) => setUpiId(e.target.value)}
        style={{ width: "100%", padding: "10px", borderRadius: "5px", border: "1px solid #ccc", marginBottom: "20px" }}
      />
      <button
        onClick={handleApply}
        style={{ padding: "10px 20px", backgroundColor: "#28a745", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
      >
        Apply & Pay
      </button>
    </div>
  );
}
