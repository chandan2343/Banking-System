import React from "react";

const Card4 = () => {
  return (
    <section className="card4">

      {/* CTA Section */}

      <div className="cta-section">

        <div className="cta-left">
          <h2>Ready To Open Account</h2>
          <p>
            Join thousands of customers banking smarter with
            Mandya City Bank.
          </p>
        </div>

        <div className="cta-right">
          <button>Get Started Today</button>
        </div>

      </div>

      {/* Footer */}

      <footer className="footer">

        <div className="footer-grid">

          {/* Logo */}

          <div className="footer-box">
            <h2 className="logo">
              Mandya City Bank
            </h2>

            <p>
              Trusted banking partner offering savings,
              loans, deposits and secure digital banking
              services.
            </p>
          </div>

          {/* Services */}

          <div className="footer-box">
            <h3>Services</h3>

            <ul>
              <li>Accounts</li>
              <li>Loans</li>
              <li>Deposits</li>
              <li>Transactions</li>
            </ul>
          </div>

          {/* Company */}

          <div className="footer-box">
            <h3>Company</h3>

            <ul>
              <li>About Us</li>
              <li>Careers</li>
              <li>News</li>
              <li>Support</li>
            </ul>
          </div>

          {/* Legal */}

          <div className="footer-box">
            <h3>Legal</h3>

            <ul>
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Security</li>
              <li>Fraud Alerts</li>
            </ul>
          </div>

          {/* Contact */}

          <div className="footer-box">
            <h3>Contact Us</h3>

            <p>Email</p>
            <span>help@mandyacitybank.com</span>

            <p>Phone</p>
            <span>+91 9876543210</span>

            <button className="subscribe-btn">
              Subscribe Newsletter
            </button>

          </div>

        </div>

        <hr />

        <div className="copyright">
          © 2026 Mandya City Bank. All Rights Reserved.
        </div>

      </footer>

    </section>
  );
};

export default Card4;