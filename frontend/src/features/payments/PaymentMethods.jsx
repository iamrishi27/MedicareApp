import React, { useState, useEffect, useRef } from "react";
import {
  FaCreditCard,
  FaUniversity,
  FaWallet,
  FaMoneyBillWave,
  FaCheckCircle,
} from "react-icons/fa";
import { SiGooglepay, SiPhonepe, SiPaytm } from "react-icons/si";
import PaymentService from "./PaymentService";
import "../../styles/PaymentMethods.css";
import Stepper from "./Stepper";

/* -------------------- BANK OPTIONS -------------------- */
const banks = ["SBI", "HDFC", "ICICI", "Axis", "Kotak"];

/* -------------------- UPI OPTIONS -------------------- */
const upiApps = [
  { name: "GooglePay", icon: <SiGooglepay /> },
  { name: "PhonePe", icon: <SiPhonepe /> },
  { name: "Paytm", icon: <SiPaytm /> },
];

const PaymentMethods = ({ appointmentId, amount, onPaymentSuccess }) => {
  const [selectedMethod, setSelectedMethod] = useState("card");
  const [paymentStatus, setPaymentStatus] = useState("idle");
  const [existingPayment, setExistingPayment] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const [otp, setOtp] = useState(["", "", "", ""]);
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [upiId, setUpiId] = useState("");
  const [upiApp, setUpiApp] = useState("GooglePay");
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [walletName, setWalletName] = useState("");

  const otpRefs = useRef([]);

  /* -------------------- FETCH EXISTING PAYMENT -------------------- */
  useEffect(() => {
    const fetchExistingPayment = async () => {
      try {
        const res = await PaymentService.getAppointmentPayment(appointmentId);
        if (res.success && res.data) {
          setExistingPayment(res.data);
          setPaymentStatus(
            res.data.status === "completed" ? "paid" : "idle"
          );
        }
      } catch (err) {
        console.error("Error fetching existing payment:", err);
      }
    };

    fetchExistingPayment();
  }, [appointmentId]);

  /* -------------------- RESET FORM -------------------- */
  const resetForm = () => {
    setPaymentStatus("idle");
    setOtp(["", "", "", ""]);
    setCardNumber("");
    setExpiry("");
    setCvv("");
    setUpiId("");
    setBankName("");
    setAccountNumber("");
    setWalletName("");
    setUpiApp("GooglePay");
    setErrorMessage("");
  };

  /* -------------------- START PAYMENT -------------------- */
  const handleStartPayment = () => {
    setErrorMessage("");

    if (selectedMethod === "card") setPaymentStatus("otp");
    else if (selectedMethod === "upi") setPaymentStatus("upi");
    else if (selectedMethod === "netbanking") setPaymentStatus("bank");
    else if (selectedMethod === "wallet") setPaymentStatus("wallet");
    else handleInitiatePayment(); // cash
  };

  /* -------------------- VALIDATE -------------------- */
  const validatePaymentDetails = () => {
    if (selectedMethod === "card") {
      if (!cardNumber || !expiry || !cvv || otp.some((d) => d === "")) {
        setErrorMessage("Enter full card details and OTP");
        return false;
      }
    }

    if (selectedMethod === "upi") {
      if (!upiId) {
        setErrorMessage("Enter UPI ID");
        return false;
      }
    }

    if (selectedMethod === "netbanking") {
      if (!bankName || !accountNumber) {
        setErrorMessage("Enter bank name & account number");
        return false;
      }
    }

    if (selectedMethod === "wallet" && !walletName) {
      setErrorMessage("Enter wallet name");
      return false;
    }

    return true;
  };

  /* -------------------- INITIATE PAYMENT -------------------- */
  const handleInitiatePayment = async () => {
    if (!validatePaymentDetails()) return;

    setPaymentStatus("pending");
    setErrorMessage("");

    try {
      const paymentData = {
        appointmentId,
        amount,
        method: selectedMethod,
        cardNumber,
        expiry,
        cvv,
        otp: otp.join(""),
        upiId,
        upiApp,
        bankName,
        accountNumber,
        walletName,
      };

      const res = await PaymentService.makePayment(paymentData);

      if (res.success && res.data) {
        const confirmed = await PaymentService.confirmPayment({
          paymentId: res.data._id,
          transactionId: "AUTO_TXN_" + Date.now(),
        });

        if (confirmed.success) {
          setExistingPayment(confirmed.data);

          /* 🔥 4 SECOND DELAY */
          setTimeout(() => {
            setPaymentStatus("paid");
            onPaymentSuccess?.(confirmed.data);
          }, 4000);
        } else {
          setPaymentStatus("idle");
          setErrorMessage("Payment confirmation failed");
        }

        return;
      }

      setPaymentStatus("idle");
      setErrorMessage(res.message || "Payment failed");
    } catch (err) {
      console.error("Payment error:", err);
      setPaymentStatus("idle");
      setErrorMessage("Payment error occurred");
    }
  };

  /* -------------------- OTP INPUT HANDLER -------------------- */
  const handleOtpInput = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 3) otpRefs.current[index + 1]?.focus();
    if (!value && index > 0) otpRefs.current[index - 1]?.focus();
  };

  return (
    <div className="payment-container">
      <Stepper
        paymentStatus={paymentStatus}
        selectedMethod={selectedMethod}
      />

      {errorMessage && <p className="error-message">{errorMessage}</p>}

      {/* -------------------- IDLE -------------------- */}
      {paymentStatus === "idle" && (
        <>
          <h4>Pay With:</h4>

          <div className="payment-options">
            <PaymentOption icon={<FaCreditCard />} label="Card"
              selected={selectedMethod === "card"}
              onClick={() => setSelectedMethod("card")} />

            <PaymentOption icon={<SiGooglepay />} label="UPI"
              selected={selectedMethod === "upi"}
              onClick={() => setSelectedMethod("upi")} />

            <PaymentOption icon={<FaUniversity />} label="Net Banking"
              selected={selectedMethod === "netbanking"}
              onClick={() => setSelectedMethod("netbanking")} />

            <PaymentOption icon={<FaWallet />} label="Wallet"
              selected={selectedMethod === "wallet"}
              onClick={() => setSelectedMethod("wallet")} />

            <PaymentOption icon={<FaMoneyBillWave />} label="Cash"
              selected={selectedMethod === "cash"}
              onClick={() => setSelectedMethod("cash")} />
          </div>

          <button className="pay-btn" onClick={handleStartPayment}>
            Pay ₹{amount}
          </button>
        </>
      )}

      {/* -------------------- CARD -------------------- */}
      {paymentStatus === "otp" && (
        <>
          <h4>Enter Card Details & OTP</h4>

          <input type="text" placeholder="Card Number"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)} />

          <input type="text" placeholder="Expiry (MM/YY)"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)} />

          <input type="password" placeholder="CVV"
            value={cvv}
            onChange={(e) => setCvv(e.target.value)} />

          <div className="otp-box">
            {otp.map((digit, i) => (
              <input key={i}
                ref={(el) => (otpRefs.current[i] = el)}
                maxLength="1"
                value={digit}
                onChange={(e) =>
                  handleOtpInput(e.target.value, i)
                } />
            ))}
          </div>

          <button className="pay-btn"
            onClick={handleInitiatePayment}>
            Submit Payment
          </button>

          <button className="pay-btn cancel"
            onClick={resetForm}>
            Cancel
          </button>
        </>
      )}

      {/* -------------------- UPI -------------------- */}
      {paymentStatus === "upi" && (
        <>
          <h4>Select UPI App</h4>

          <select value={upiApp}
            onChange={(e) => setUpiApp(e.target.value)}>
            {upiApps.map((app) => (
              <option key={app.name} value={app.name}>
                {app.name}
              </option>
            ))}
          </select>

          <input type="text"
            placeholder="example@upi"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)} />

          <button className="pay-btn"
            onClick={handleInitiatePayment}>
            Pay ₹{amount}
          </button>

          <button className="pay-btn cancel"
            onClick={resetForm}>
            Cancel
          </button>
        </>
      )}

      {/* -------------------- NET BANKING -------------------- */}
      {paymentStatus === "bank" && (
        <>
          <h4>Select Bank</h4>

          <select value={bankName}
            onChange={(e) => setBankName(e.target.value)}>
            <option value="">Select Bank</option>
            {banks.map((bank) => (
              <option key={bank} value={bank}>
                {bank}
              </option>
            ))}
          </select>

          <input type="text"
            placeholder="Account Number"
            value={accountNumber}
            onChange={(e) =>
              setAccountNumber(e.target.value)
            } />

          <button className="pay-btn"
            onClick={handleInitiatePayment}>
            Submit Payment
          </button>

          <button className="pay-btn cancel"
            onClick={resetForm}>
            Cancel
          </button>
        </>
      )}

      {/* -------------------- WALLET -------------------- */}
      {paymentStatus === "wallet" && (
        <>
          <h4>Enter Wallet Name</h4>

          <input type="text"
            placeholder="Wallet Name"
            value={walletName}
            onChange={(e) =>
              setWalletName(e.target.value)
            } />

          <button className="pay-btn"
            onClick={handleInitiatePayment}>
            Submit Payment
          </button>

          <button className="pay-btn cancel"
            onClick={resetForm}>
            Cancel
          </button>
        </>
      )}

      {/* -------------------- PENDING -------------------- */}
      {paymentStatus === "pending" && (
        <div className="status-box">
          <div className="spinner"></div>
          <h3>Processing Payment...</h3>
          <p>Please wait while we process your payment</p>
        </div>
      )}

      {/* -------------------- PAID -------------------- */}
      {paymentStatus === "paid" && existingPayment && (
        <div className="status-box success">
          <FaCheckCircle className="success-icon" />
          <h3>Payment Successful</h3>
          <p>₹{amount} Paid Successfully</p>

          <button className="pay-btn green"
            onClick={() =>
              onPaymentSuccess(existingPayment)
            }>
            View Receipt
          </button>
        </div>
      )}
    </div>
  );
};

/* -------------------- PAYMENT OPTION COMPONENT -------------------- */
const PaymentOption = ({
  icon,
  label,
  selected,
  onClick,
}) => (
  <div
    className={`payment-option ${
      selected ? "active" : ""
    }`}
    onClick={onClick}
  >
    <span className="icon">{icon}</span>
    {label}
  </div>
);

export default PaymentMethods;