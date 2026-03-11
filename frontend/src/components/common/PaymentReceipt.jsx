// import React from "react";
// import "./PaymentReceipt.css"; 

// const PaymentReceipt = ({ receiptData }) => {
//   if (!receiptData)
//     return <p className="no-receipt">No receipt data available.</p>;

//   const { patient, doctor, appointment, payment } = receiptData;

//   return (
//     <div className="receipt-container">
//       <h2 className="receipt-title">Payment Receipt</h2>

//       <section className="receipt-section">
//         <h3>Patient Information</h3>
//         <p><strong>Name:</strong> {patient.name}</p>
//         <p><strong>Email:</strong> {patient.email}</p>
//         {patient.id && <p><strong>Patient ID:</strong> {patient.id}</p>}
//       </section>

//       <section className="receipt-section">
//         <h3>Doctor Information</h3>
//         <p><strong>Name:</strong> {doctor.name}</p>
//         <p><strong>Email:</strong> {doctor.email}</p>
//         <p><strong>Specialization:</strong> {doctor.specialization}</p>
//         {doctor.hospital && <p><strong>Hospital:</strong> {doctor.hospital}</p>}
//       </section>

//       <section className="receipt-section">
//         <h3>Appointment Details</h3>
//         <p><strong>Date:</strong> {new Date(appointment.date).toLocaleDateString()}</p>
//         <p><strong>Time:</strong> {appointment.time}</p>
//         {appointment.id && <p><strong>Appointment ID:</strong> {appointment.id}</p>}
//       </section>

//       <section className="receipt-section payment-details">
//         <h3>Payment Details</h3>
//         <p><strong>Amount:</strong> ₹{payment.amount}</p>
//         <p><strong>Method:</strong> {payment.method.toUpperCase()}</p>
//         {payment.transactionId && <p><strong>Transaction ID:</strong> {payment.transactionId}</p>}
//         <p><strong>Status:</strong> <span className={`status ${payment.status.toLowerCase()}`}>{payment.status}</span></p>
//       </section>

//       <p className="receipt-footer">Thank you for choosing our services!</p>
//     </div>
//   );
// };

// export default PaymentReceipt;