"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cart, setCart] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState({});
  const [quantities, setQuantities] = useState({});

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const getSizes = (product) => {
    const name = product.name.toLowerCase();
    if (["shirt", "t-shirt", "pant", "pants", "kurthi", "kurti"].some((w) => name.includes(w))) {
      return ["S", "M", "L", "XL"];
    } else if (["shoe", "shoes", "sneaker"].some((w) => name.includes(w))) {
      return [6, 7, 8, 9, 10, 11];
    } else {
      return [];
    }
  };

  const handleAddToCart = (product) => {
    const size = selectedSizes[product._id] || "";
    const quantity = quantities[product._id] || 1;

    if (getSizes(product).length > 0 && size === "") {
      alert("Please select a size!");
      return;
    }

    const existing = cart.find((item) => item._id === product._id && item.size === size);
    if (existing) {
      alert("This product with selected size is already in cart!");
      return;
    }

    cart.push({ ...product, size, quantity });
    setCart([...cart]);
    alert("Added to cart!");
  };

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ 
      minHeight: "100vh", 
      padding: "20px", 
      background: "linear-gradient(135deg, #f0f8ff, #e6f7ff)", // light gradient background
    }}>
      {/* Navbar */}
      <nav style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "15px", marginBottom: "20px" }}>
        <Link href="/login" style={{ backgroundColor: "#17a2b8", color: "white", padding: "8px 16px", borderRadius: "5px", textDecoration: "none", fontWeight: "bold" }}>Login</Link>
        <Link href="/register" style={{ backgroundColor: "#6f42c1", color: "white", padding: "8px 16px", borderRadius: "5px", textDecoration: "none", fontWeight: "bold" }}>Register</Link>
        <Link href="/cart" style={{ backgroundColor: "#007bff", color: "white", borderRadius: "5px", padding: "8px 16px", textDecoration: "none", fontWeight: "bold" }}>
          🛒 Cart ({cart.length})
        </Link>
      </nav>

      <h1 style={{ textAlign: "center", fontSize: "2.5rem", marginBottom: "20px", color: "#333" }}>ShopEasy</h1>

      <h2 style={{ marginBottom: "20px" }}>Products</h2>

      {products.length > 0 ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
          {products.map((product) => {
            const sizes = getSizes(product);
            return (
              <div 
                key={product._id} 
                style={{ 
                  border: "1px solid #ccc", 
                  borderRadius: "12px", 
                  padding: "15px", 
                  textAlign: "center", 
                  backgroundColor: "#fff", 
                  boxShadow: "0 4px 8px rgba(0,0,0,0.1)", 
                  transition: "transform 0.2s",
                }}
              >
                {product.image && (
                  <img src={product.image} alt={product.name} style={{ width: "100%", height: "200px", objectFit: "contain", marginBottom: "10px", borderRadius: "5px" }} />
                )}
                <h2 style={{ fontSize: "1.2rem" }}>{product.name}</h2>
                <p><strong>Brand:</strong> {product.brand}</p>
                <p><strong>Price:</strong> ₹{product.price}</p>
                <p>{product.description}</p>

                {/* Size Selector */}
                {sizes.length > 0 && (
                  <select
                    value={selectedSizes[product._id] || ""}
                    onChange={(e) => setSelectedSizes({ ...selectedSizes, [product._id]: e.target.value })}
                    style={{ margin: "10px 0", padding: "5px" }}
                  >
                    <option value="">Select Size</option>
                    {sizes.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                )}

                {/* Quantity Selector */}
                <input
                  type="number"
                  min={1}
                  value={quantities[product._id] || 1}
                  onChange={(e) => setQuantities({ ...quantities, [product._id]: Number(e.target.value) })}
                  style={{ width: "60px", padding: "5px", marginBottom: "10px" }}
                />

                {/* Buttons */}
                <div>
                  <button
                    onClick={() => handleAddToCart(product)}
                    style={{ padding: "8px 15px", backgroundColor: "#28a745", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: "bold", marginBottom: "5px" }}
                  >
                    Add to Cart
                  </button>

                  <Link
                    href={`/viewDetails/${product._id}`}
                    style={{ display: "inline-block", backgroundColor: "#ffc107", color: "black", padding: "8px 15px", borderRadius: "5px", textDecoration: "none", fontWeight: "bold", marginLeft: "5px" }}
                  >
                    View Details
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p>No products found</p>
      )}
    </div>
  );
}
