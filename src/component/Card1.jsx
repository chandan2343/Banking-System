import React, { useEffect, useState } from "react";


const Card1 = () => {

  const slides = [

    {
      image:"https://c8.alamy.com/comp/E3K1JP/family-using-digital-devices-at-breakfast-table-E3K1JP.jpg",
      title: "Your Financial Future Starts Here",
      subtitle: "Open a Savings Account in Minutes",
      button: "Open Account"
    },

    {
      image:"https://image.shutterstock.com/z/stock-photo-young-happy-family-couple-meeting-with-bank-worker-to-sign-loan-contract-discussing-banking-credit-1949264818.jpg",
      title: "Personal & Home Loans",
      subtitle: "Interest Rates Starting From 8.5%",
      button: "Apply Loan"
    },

    {
      image:"https://businessoutstanders.s3.amazonaws.com/news/2025/6/singapore-bank-fixed-deposit-savings-account-interest-rates-concept.webp",
      title: "Grow Your Money",
      subtitle: "Fixed Deposit with Attractive Returns",
      button: "Know More"
    },

    {
      image:"https://www.internetgovernance.org/wp-content/uploads/Narrative_dec_1_2023-scaled.jpg",
      title: "Digital Banking",
      subtitle: "Bank Anytime Anywhere",
      button: "Explore"
    }

  ];

  const [current, setCurrent] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );

    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent(current === slides.length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  };

  return (
    <section className="hero">
      <img src={slides[current].image} alt="banner" className="hero-image" />

      <div className="overlay">
        <h1>{slides[current].title}</h1>
        <p>{slides[current].subtitle}</p>
        <button>{slides[current].button}</button>
      </div>

      <button className="prev" onClick={prevSlide}>❮</button>

      <button className="next" onClick={nextSlide}>❯</button>

      <div className="dots">
        {
          slides.map((item, index) => (
            <span
              key={index}
              className={ current === index ? "dot active" : "dot"}
              onClick={() => setCurrent(index)}
            >
            </span>
          ))
        }
      </div>

    </section>
  );
};

export default Card1;