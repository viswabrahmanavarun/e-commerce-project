"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation"; // For Next 13 app directory
import axios from "axios";

export default function ViewDetails() {
  const router = useRouter();
  const params = useParams();
  const productId = params.id; // Correctly get the product ID from the URL

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/products/${productId}`);
        setProduct(res.data);
      } catch (err) {
        console.error("Failed to fetch product:", err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  if (loading) return <p>Loading product...</p>;
  if (!product) return <p>Product not found</p>;

  // Determine sizes
  const getSizes = () => {
    const lowerName = product.name.toLowerCase();
    if (["shirt", "t-shirt", "pant", "pants", "kurthi", "kurti"].some((w) => lowerName.includes(w))) {
      return ["S", "M", "L", "XL"];
    } else if (["shoe", "shoes", "sneaker"].some((w) => lowerName.includes(w))) {
      return [6, 7, 8, 9, 10, 11];
    } else {
      return [];
    }
  };

  const handleAddToCart = () => {
    if (getSizes().length > 0 && selectedSize === "") {
      alert("Please select a size!");
      return;
    }

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const existing = cart.find((item) => item._id === product._id && item.size === selectedSize);
    if (existing) {
      alert("This product with selected size is already in cart!");
      router.push("/cart");
      return;
    }

    cart.push({ ...product, size: selectedSize, quantity });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
    router.push("/cart"); // Directly go to cart
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <h1>{product.name}</h1>
      {product.image && (
        <img
          src={product.image}
          alt={product.name}
          style={{ width: "100%", height: "400px", objectFit: "contain", marginBottom: "20px" }}
        />
      )}
      <p><strong>Brand:</strong> {product.brand}</p>
      <p><strong>Price:</strong> ₹{product.price}</p>
      <p>{product.description}</p>

      {/* Size selection */}
      {getSizes().length > 0 && (
        <div style={{ margin: "15px 0" }}>
          <label htmlFor="size">Size: </label>
          <select
            id="size"
            value={selectedSize}
            onChange={(e) => setSelectedSize(e.target.value)}
            style={{ padding: "5px", marginLeft: "10px" }}
          >
            <option value="">Select size</option>
            {getSizes().map((size) => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </div>
      )}

      {/* Quantity selection */}
      <div style={{ margin: "15px 0" }}>
        <label htmlFor="quantity">Quantity: </label>
        <input
          type="number"
          id="quantity"
          min={1}
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          style={{ width: "60px", marginLeft: "10px", padding: "5px" }}
        />
      </div>

      {/* Add to Cart */}
      <button
        onClick={handleAddToCart}
        style={{
          padding: "10px 20px",
          backgroundColor: "#28a745",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}
