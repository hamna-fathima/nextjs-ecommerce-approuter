
"use client";  

import Link from "next/link";
import 'bootstrap/dist/css/bootstrap.min.css'; 


export default function Home() {

  return (
    <div>

       <div className="head-section">
      <h1>Welcome to MyStore 🛍️</h1>
      <p>Find your favorite products at the best prices!</p>
        </div>

      <div className="container my-5">
        <h3 className="mb-4">Featured Products</h3>
        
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
