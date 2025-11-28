"use client";
import { useRouter } from "next/navigation";

export default function OrderConfirmation() {
  const router = useRouter();

  const handleBackToHome = () => {
    router.push("/cart"); // or home page if you have
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
      <h1>🎉 Congratulations!</h1>
      <p>Your order has been placed successfully.</p>
      <button
        onClick={handleBackToHome}
        style={{ padding: "10px 20px", backgroundColor: "#28a745", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", marginTop: "20px" }}
      >
        Back to Cart
      </button>
    </div>
  );
}
