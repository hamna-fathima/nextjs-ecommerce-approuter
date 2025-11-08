"use client";

import { useRouter } from "next/navigation";
import { CartContext } from "../context/cartContext";
import { useContext } from "react";


export default function GotoCartButton({product}:any) {
  const { addToCart } = useContext(CartContext);

  return (
    <button
      onClick={() => addToCart({product})}
      style={{
        padding: "10px 20px",
        background: "#0070f3",
        color: "white",
        borderRadius: "6px",
        marginTop: "10px",
      }}
    >
      Add to Cart
    </button>
  );
}
