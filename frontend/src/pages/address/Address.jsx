import { useState } from "react";
import { useRouter } from "next/router";

export default function Address() {
  const router = useRouter();
  const [address, setAddress] = useState({
    firstName: "",
    fullName: "",
    phone: "",
    area: "",
    street: "",
    city: "",
    pincode: "",
    state: "",
  });

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    localStorage.setItem("customerAddress", JSON.stringify(address));
    router.push("/cart");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
      <h2>Customer Address</h2>
      {Object.keys(address).map((key) => (
        <input
          key={key}
          name={key}
          placeholder={key
            .replace(/([A-Z])/g, " $1")
            .replace(/^./, (str) => str.toUpperCase())}
          value={address[key]}
          onChange={handleChange}
          style={{
            display: "block",
            margin: "10px 0",
            padding: "10px",
            width: "100%",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />
      ))}
      <button
        onClick={handleSave}
        style={{
          padding: "10px 20px",
          marginTop: "15px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Save Address
      </button>
    </div>
  );
}
