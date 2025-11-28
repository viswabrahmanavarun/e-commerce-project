import Link from "next/link";
import styles from "@/styles/Header.module.css";

export default function Header() {
  return (
    <nav className={styles.nav}>
      <Link href="/">Home</Link>
      <Link href="/cart">Cart</Link>
      <Link href="/login">Login</Link>
      <Link href="/register">Register</Link>
    </nav>
  );
}
