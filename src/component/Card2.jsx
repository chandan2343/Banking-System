import React from "react";

const Card2 = () => {
  return (
    <section className="services-section">

      <div className="services-heading">

        <p className="services-subtitle">BANKING WITH EASE</p>

        <h1> Catering To All Your Needs</h1>

      </div>
      <div className="services-container">
        {/* Loan Card */}
        <div className="service-card">
          <div className="service-icon">
            💰
          </div>
          <h2> Apply For Instant Loan</h2>

          <p>
            Get funds directly to your account within minutes.
            No paperwork. No hassle.
          </p>

          <ul>
            <li>✔ Amounts from ₹10,000 to ₹5 Lakhs</li>
            <li>✔ Flexible repayment 3–36 Months</li>
            <li>✔ Approval in under 2 Minutes</li>
          </ul>

          <div className="service-buttons">
            <button className="apply-btn">
              Apply Now
            </button>

            <button className="know-btn">
              Know More
            </button>
          </div>

        </div>

        {/* Deposit Card */}

        <div className="service-card">
          <div className="service-icon">
            🏦
          </div>
          <h2>Apply For Fixed Deposit</h2>

          <p>
            Start earning guaranteed returns with safe
            investment plans.
          </p>

          <ul>
            <li>✔ Interest up to 7.5% per annum</li>
            <li>✔ Flexible tenure from 6 Months to 5 Years</li>
            <li>✔ DICGC Insurance up to ₹5 Lakhs</li>
          </ul>

          <div className="service-buttons"> 
            <button className="apply-btn">
              Apply Now
            </button>

            <button className="know-btn">
              Know More
            </button>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Card2;