// // // src/features/payments/PaymentPage.jsx
// // import React, { useEffect, useState } from "react";
// // import { useParams, useNavigate } from "react-router-dom";
// // import PaymentMethods from "./PaymentMethods";
// // import PaymentService from "./PaymentService";
// // import Loader from "../../components/ui/Loader";

// // const PaymentPage = () => {
// //   // 1️⃣ Get appointmentId from URL
// //   const { appointmentId } = useParams();
// //   const navigate = useNavigate();

// //   // 2️⃣ State hooks
// //   const [amount, setAmount] = useState(0);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");

// //   // 3️⃣ Fetch appointment data on mount
// //   useEffect(() => {
// //     const fetchAppointment = async () => {
// //       try {
// //         console.log("🔥 Fetching appointment:", appointmentId);

// //         const appointment = await PaymentService.getAppointment(appointmentId);
// //         console.log("📄 Appointment response:", appointment);

// //         if (!appointment) {
// //           console.warn("⚠️ Appointment not found");
// //           throw new Error("Appointment not found");
// //         }

// //         console.log("💰 Appointment fee:", appointment.fee);
// //         setAmount(appointment.fee);
// //       } catch (err) {
// //         console.error("❌ Error fetching appointment:", err);
// //         setError("Failed to load appointment.");
// //       } finally {
// //         console.log("⏹️ Finished fetching appointment, setting loading false");
// //         setLoading(false); // 🔥 VERY IMPORTANT
// //       }
// //     };

// //     if (appointmentId) {
// //       console.log("✅ appointmentId exists, calling fetchAppointment");
// //       fetchAppointment();
// //     } else {
// //       console.error("❌ Invalid appointment ID");
// //       setError("Invalid appointment ID");
// //       setLoading(false);
// //     }
// //   }, [appointmentId]);

// //   // 4️⃣ Payment success callback
// //   const handlePaymentSuccess = (paymentData) => {
// //     console.log("🎉 Payment successful:", paymentData);
// //     navigate(`/receipt/${paymentData._id}`);
// //   };

// //   // 5️⃣ Render loading or error state
// //   if (loading) {
// //     console.log("⏳ Loading payment page...");
// //     return <p>Loading...</p>;
// //   }

// //   if (error) {
// //     console.log("⚠️ Rendering error:", error);
// //     return <p style={{ color: "red" }}>{error}</p>;
// //   }

// //   // 6️⃣ Render payment methods
// //   console.log("✅ Rendering PaymentMethods component with amount:", amount);
// //   return (
// //     <div style={{ padding: "20px" }}>
// //       <h2>Make Payment</h2>
// //       <p>Amount: ₹{amount}</p>

// //       <PaymentMethods
// //         appointmentId={appointmentId}
// //         amount={amount}
// //         onPaymentSuccess={handlePaymentSuccess}
// //       />
// //     </div>
// //   );
// // };

// // export default PaymentPage;

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PaymentMethods from "./PaymentMethods";
import PaymentService from "./PaymentService";

const PaymentPage = () => {
  const { appointmentId } = useParams();
  const navigate = useNavigate();

  const [amount, setAmount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [existingPayment, setExistingPayment] = useState(null);

  // 🔹 Fetch appointment and existing payment
  useEffect(() => {
    if (!appointmentId) {
      setError("Invalid appointment ID");
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        console.log("⏳ Fetching appointment:", appointmentId);

        // Timeout-safe fetch for appointment
        const appointment = await Promise.race([
          PaymentService.getAppointment(appointmentId),
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error("Timeout fetching appointment")), 5000)
          ),
        ]);

        if (!appointment || appointment.fee == null) {
          throw new Error("Appointment not found or fee missing");
        }

        setAmount(appointment.fee);

        // ✅ Fetch existing payment using new backend route
        const paymentRes = await PaymentService.getAppointmentPayment(appointmentId);
        if (paymentRes.success && paymentRes.data) {
          setExistingPayment(paymentRes.data);
          console.log("✅ Existing payment found:", paymentRes.data);
        }

      } catch (err) {
        console.error("❌ Error fetching data:", err.message);
        setError(err.message || "Failed to load data");
      } finally {
        setLoading(false);
        console.log("⏹️ Loading finished");
      }
    };

    fetchData();
  }, [appointmentId]);

  // 🔹 Payment success callback
  const handlePaymentSuccess = (paymentData) => {
    if (!paymentData?._id) {
      console.error("❌ Invalid payment data");
      return;
    }

    if (paymentData.status === "completed") {
      console.log("🎉 Payment completed:", paymentData);
    } else if (paymentData.status === "pending") {
      console.log("⏳ Payment pending:", paymentData);
    } else if (paymentData.status === "failed") {
      console.log("❌ Payment failed:", paymentData);
    }

    navigate(`/receipt/${paymentData._id}`);
  };

  // 🔹 Render
  if (loading) return <p>⏳ Loading appointment details...</p>;
  if (error)
    return (
      <div>
        <p style={{ color: "red" }}>⚠️ {error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );

  if (existingPayment)
    return (
      <div style={{ padding: "20px" }}>
        <h2>Payment Already Completed ✅</h2>
        <p>Amount Paid: ₹{existingPayment.amount}</p>
        <p>Payment Method: {existingPayment.method}</p>
        <p>Status: {existingPayment.status}</p>
        <button onClick={() => navigate(`/receipt/${existingPayment._id}`)}>
          View Receipt
        </button>
      </div>
    );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Make Payment</h2>
      <p>Amount: ₹{amount}</p>

      <PaymentMethods
        appointmentId={appointmentId}
        amount={amount}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
};

export default PaymentPage;