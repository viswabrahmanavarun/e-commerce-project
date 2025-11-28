// src/pages/login.jsx
import { useState } from "react";
import { useRouter } from "next/router";

export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({
    emailOrPhone: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can call login API
    router.push("/");
  };

  return (
    <div className="form-container">
      <h1>ShopEasy</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="emailOrPhone"
          placeholder="Email or Phone Number"
          value={form.emailOrPhone}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Login</button>
      </form>

      <style jsx>{`
        .form-container {
          max-width: 400px;
          margin: 100px auto;
          text-align: center;
        }
        input {
          display: block;
          width: 100%;
          padding: 10px;
          margin: 10px 0;
        }
        button {
          padding: 10px 20px;
          cursor: pointer;
          margin-top: 10px;
        }
      `}</style>
    </div>
  );
}
