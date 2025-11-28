import Link from "next/link";
import styles from "@/styles/ProductCard.module.css";

export default function ProductCard({ product }) {
  return (
    <div className={styles.card}>
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <Link href={`/product?id=${product.id}`}>View</Link>
    </div>
  );
}
