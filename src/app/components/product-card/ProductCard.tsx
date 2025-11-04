
"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "../../context/cartContext";
import styles from "../../styles/ProductCard.module.css";

export default function ProductCard({ product }: any) {
  const router = useRouter();
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart(product);
    setTimeout(() => setIsAdding(false), 500);
  };

  return (
    <div className={styles.cardContainer}>
      <img
        src={product.image}
        alt={product.title}
        className={styles.productImage}
      />
      <p className={styles.productTitle}>{product.title}</p>

      <button
        className={`${styles.button} ${styles.addButton}`}
        onClick={handleAddToCart}
      >
        {isAdding ? "Adding..." : "Add to Cart"}
      </button>

      <button
        className={`${styles.button} ${styles.detailsButton}`}
        onClick={() => router.push(`/products/${product.id}`)}
      >
        Details
      </button>

      <button
        className={`${styles.button} ${styles.samePageButton}`}
        onClick={() => router.push("/products?title=" + product.title)}
      >
        Same Page Navigation
      </button>
    </div>
  );
}
