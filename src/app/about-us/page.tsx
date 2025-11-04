import React from "react"
import Image from "next/image"

export default function AboutUs() {
  return (
    <div>
      <Image
        src="/images/aboutus.jpg"       
        width={600}                      
        height={400}                
        alt="About us"
        style={{ maxWidth: "100%", height: "auto" }}
      />
      <p>
        Our E-commerce store is built with the vision of making online shopping
        simple, reliable, and enjoyable. We aim to provide customers with
        quality products, affordable prices, and a hassle-free shopping
        experience from browsing to checkout.
      </p>
    </div>
  )
}
