import React from "react";

function Footer() {
  return (
    <footer className="bg-dark text-light mt-5 pt-5 pb-3">
      <div className="container">
        <div className="row text-start">
          {/* About Section */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold">About</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none">Contact Us</a></li>
              <li><a href="#" className="text-light text-decoration-none">About Us</a></li>
              <li><a href="#" className="text-light text-decoration-none">Careers</a></li>
              <li><a href="#" className="text-light text-decoration-none">Press</a></li>
            </ul>
          </div>

          {/* Group Companies */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold">Group Companies</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none">Myntra</a></li>
              <li><a href="#" className="text-light text-decoration-none">Cleartrip</a></li>
              <li><a href="#" className="text-light text-decoration-none">Shopsy</a></li>
            </ul>
          </div>

          {/* Help Section */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold">Help</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none">Payment</a></li>
              <li><a href="#" className="text-light text-decoration-none">Shipping</a></li>
              <li><a href="#" className="text-light text-decoration-none">FAQ</a></li>
            </ul>
          </div>

          {/* Address */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold">Registered Office</h5>
            <p className="small">
              India Pvt. Ltd., <br />
              Embassy Tech Village, Bengaluru, <br />
              Karnataka, India <br />
              CIN: U51109KA2012PTC066107 <br />
              Tel: <span className="fw-semibold">044-45614700</span>
            </p>
          </div>
        </div>

        <hr className="border-secondary" />

        <div className="d-flex justify-content-between align-items-center">
          <p className="mb-0">&copy; 2025 My E-Commerce App | All Rights Reserved</p>
          <div>
            <i className="fa-brands fa-facebook mx-2"></i>
            <i className="fa-brands fa-twitter mx-2"></i>
            <i className="fa-brands fa-youtube mx-2"></i>
            <i className="fa-brands fa-instagram mx-2"></i>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
