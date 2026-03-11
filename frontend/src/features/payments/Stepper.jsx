import React from "react";
import "../../styles/Stepper.css"


const Stepper = ({ paymentStatus, selectedMethod = "card" }) => {
 
  const methodLabels = {
    card: "Enter Card Details",
    upi: "Enter UPI Details",
    netbanking: "Enter Bank Details",
    wallet: "Wallet Payment",
    cash: "Cash Payment",
  };

  const steps = [
    "Select Method",           
    methodLabels[selectedMethod] || "Enter Details", 
    "Pending",                           
    "Paid",                             
  ];


  const activeIndex =
    paymentStatus === "idle"
      ? 0                               
      : ["otp", "upi", "bank"].includes(paymentStatus)
      ? 1                               
      : paymentStatus === "pending"
      ? 2                               
      : 3;                           

  return (
    <div className="stepper">
      {steps.map((step, i) => (
        <div key={i} className={`step ${i <= activeIndex ? "active" : ""}`}>
          <span>{step}</span>
        </div>
      ))}
    </div>
  );
};

export default Stepper;