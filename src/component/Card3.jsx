import React from "react";

const Card3 = () => {
  return (
    <section className="card3">

      <div className="card3-heading">
        <p>OUR SERVICES</p>
        <h1>Catering All Your Needs</h1>
      </div>

      <div className="card3-container">
        {/* Loan Card */}
        <div className="service-card">
          <div className="icon">
            💰
          </div>
          <h2>Apply For Instant Loan</h2>
          <p>
            Get funds directly into your account within minutes with
            easy documentation.
          </p>

          <ul>
            <li>✔ Loan Amount ₹10,000 - ₹5,00,000</li>
            <li>✔ Flexible EMI Options</li>
            <li>✔ Fast Approval</li>
            <li>✔ Low Interest Rate</li>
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

          <div className="icon">
            🏦
          </div>

          <h2>Apply For Fixed Deposit</h2>

          <p>
            Start growing your savings with guaranteed returns and
            flexible tenure.
          </p>

          <ul>
            <li>✔ Interest up to 8.5% p.a.</li>
            <li>✔ Secure Investment</li>
            <li>✔ Flexible Tenure</li>
            <li>✔ Safe & Risk Free</li>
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

export default Card3;