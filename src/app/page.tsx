
"use client";  

import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";
import Carousel from "react-bootstrap/Carousel";
import 'bootstrap/dist/css/bootstrap.min.css'; 


export default function Home() {
   
   const products = [ /* … your product objects with id, etc */ ];
  // const offers = [ /* … your offer objects with id, title, desc */ ];

  return (
    <div>
      <Carousel className="mb-5 shadow-lg rounded">
        <Carousel.Item>
          <img
            className="d-block w-100 rounded"
            src="https://ps.w.org/woo-product-carousel-slider-and-grid-ultimate/assets/banner-1544x500.jpg?rev=2812931"
            alt="First slide"
          />
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100 rounded"
            src="https://i.ytimg.com/vi/gTqz7b67bM8/maxresdefault.jpg"
            alt="Second slide"
          />
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100 rounded"
            src="https://rukminim1.flixcart.com/fk-p-flap/3240/540/image/edd13e546319db37.jpeg?q=60"
            alt="Third slide"
          />
        </Carousel.Item>
      </Carousel>

      <div className="container my-5">
        <h3 className="mb-4">Featured Products</h3>
        {/* <section className="row">
          {products.slice(0, 4).map((p) => (
            <div key={p.id} className="col-md-3 mb-4">
              <ProductCard product={p} />
            </div>
          ))}
        </section>  */}
      </div>
      
      <section className="container">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h4>Popular Categories</h4>
          <Link href="/products">See all</Link>  
        </div>
        <div className="row">
          <div className="col-md-3">
            <div className="card p-3 text-center">Electronics</div>
          </div>
          <div className="col-md-3">
            <div className="card p-3 text-center">Clothing</div>
          </div>
          <div className="col-md-3">
            <div className="card p-3 text-center">Home</div>
          </div>
          <div className="col-md-3">
            <div className="card p-3 text-center">Sports</div>
          </div>
        </div>
      </section>
    </div>
  );
}
