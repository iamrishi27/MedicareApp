import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PaymentService from "./PaymentService";
import Button from "../../components/ui/Button"; 
import "../../styles/ReceiptPage.css";

const ReceiptPage = () => {
  const { paymentId } = useParams();
  const navigate = useNavigate();

  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const hasFetched = useRef(false);

  useEffect(() => {
    if (!paymentId) {
      setError("Invalid payment ID");
      setLoading(false);
      return;
    }

    if (hasFetched.current) return;
    hasFetched.current = true;

    const fetchReceipt = async () => {
      try {
        console.log("📄 Fetching receipt:", paymentId);
        const res = await PaymentService.getReceipt(paymentId);

        if (res?.success && res?.data) {
          setReceipt(res.data);
        } else {
          setError(res?.message || "Receipt not found");
        }
      } catch (err) {
        console.error("Receipt fetch error:", err);
        setError("Failed to load receipt");
      } finally {
        setLoading(false);
      }
    };

    fetchReceipt();
  }, [paymentId]);

  const handleDownload = async () => {
    if (!paymentId) return;
    await PaymentService.downloadReceipt(paymentId);
  };

  // UI STATES

  if (loading) {
    return (
      <div className="receipt-loading">
        <h2>Loading receipt...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="receipt-error">
        <h3>{error}</h3>
        <Button color="gray" onClick={() => navigate("/appointments")}>
          Back to Appointments
        </Button>
      </div>
    );
  }

  if (!receipt) {
    return (
      <div className="receipt-empty">
        <h3>No receipt found</h3>
        <Button color="gray" onClick={() => navigate("/appointments")}>
          Back to Appointments
        </Button>
      </div>
    );
  }

  // SAFE DATA EXTRACTION

  const {
    _id,
    appointment,
    amount = 0,
    method = "N/A",
    createdAt,
    status,
    transactionId,
  } = receipt;

  const patientName = appointment?.patient?.name ?? "N/A";
  const doctorName = appointment?.doctor?.name ?? "N/A";
  const appointmentDate = appointment?.date
    ? new Date(appointment.date).toLocaleDateString()
    : "N/A";
  const appointmentTime = appointment?.time ?? "N/A";

  const formattedDate = createdAt
    ? new Date(createdAt).toLocaleString()
    : "N/A";

  const getStatusLabel = () => {
    if (status === "completed") return { text: "Paid", color: "green" };
    if (status === "pending") return { text: "Pending", color: "orange" };
    if (status === "failed") return { text: "Failed", color: "red" };
    return { text: "Unknown", color: "gray" };
  };

  const statusInfo = getStatusLabel();

  // MAIN RENDER

  return (
    <div className="receipt-container">
      <div className="receipt-card">
        <h1 className="receipt-title">Payment Receipt</h1>

        <div className="receipt-details">
          <p>
            <strong>Receipt ID:</strong> {_id}
          </p>

          {transactionId && (
            <p>
              <strong>Transaction ID:</strong> {transactionId}
            </p>
          )}

          <p>
            <strong>Date:</strong> {formattedDate}
          </p>

          <p>
            <strong>Method:</strong> {method}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            <span style={{ color: statusInfo.color, fontWeight: "bold" }}>
              {statusInfo.text}
            </span>
          </p>

          <p className="receipt-amount">
            <strong>Amount:</strong> ₹{amount}
          </p>
        </div>

        <hr className="receipt-divider" />

        <div className="receipt-appointment">
          <h3>Appointment Info</h3>
          <p>
            <strong>Patient:</strong> {patientName}
          </p>
          <p>
            <strong>Doctor:</strong> {doctorName}
          </p>
          <p>
            <strong>Date:</strong> {appointmentDate}
          </p>
          <p>
            <strong>Time:</strong> {appointmentTime}
          </p>
        </div>

        <div style={{ marginTop: "20px" }}>
          <Button color="blue" onClick={handleDownload}>
            Download Receipt
          </Button>
        </div>

        <div style={{ marginTop: "10px" }}>
          <Button color="gray" onClick={() => navigate("/appointments")}>
            Back to Appointments
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptPage;