// "use client";
// import Link from "next/link";
// import styles from "../../styles/product.module.css";

// export default function ProductCard({ product }: any) {
//   return (
//     <Link href={`/products/${product.id}`}>
//       <div className={styles.card}>
//         <img src={product.image} alt={product.title} width={150} height={150} />
//         <h4>{product.title.slice(0, 30)}...</h4>
//         <p className={styles.price}>₹ {product.price}</p>
//       </div>
//     </Link>
//   );
// }
"use client";
import Link from "next/link";
import { useContext } from "react";
import { CartContext } from "@/app/context/cartContext";
import styles from "../../styles/product.module.css";
// import Image from "next/image";

export default function ProductCard({ product }: any) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className={styles.card}>
      <Link href={`/products/${product.id}`}>
        <img src={product.image} alt={product.title} width={150} height={150} />
        <h4>{product.title.slice(0, 30)}...</h4>
        <p className={styles.price}>₹ {product.price}</p>
      </Link>

      <button
        className={styles.cartButton}
        onClick={() => addToCart(product)} 
      >
        Add to Cart
      </button>
    </div>
  );
}
