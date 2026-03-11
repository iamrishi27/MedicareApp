// import React, { useState } from "react";
// import { useParams, useNavigate,useLocation  } from "react-router-dom";
// import AppointmentService from "./AppointmentService";
// import "../../styles/BookAppointment.css";

// const BookAppointment = () => {
//   const { doctorId } = useParams();
//   const navigate = useNavigate();

//   const [date, setDate] = useState("");
//   const [time, setTime] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const location = useLocation();
// const queryParams = new URLSearchParams(location.search);
// const fee = queryParams.get("fee");

//   const handleBook = async () => {
//     if (!date || !time) {
//       setError("Please select both date and time.");
//       return;
//     }

//     setError("");
//     setLoading(true);

//     try {
//       await AppointmentService.bookAppointment({
//         doctor: doctorId,
//         date,
//         time,
//       fee: Number(fee),
//       });

//       alert("Appointment booked successfully!");


//       navigate("/appointments");
//     } catch (err) {
//       console.error(err);
//       setError(err?.response?.data?.message || "Failed to book appointment");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Today's date in YYYY-MM-DD format for min attribute
//   const today = new Date().toISOString().split("T")[0];

//   return (
//     <div className="book-appointment-card">
//       <h2>Book Appointment</h2>

//       {error && <p className="error-message">{error}</p>}

//       <label>
//         Select Date:
//         <input
//           type="date"
//           value={date}
//           min={today}
//           onChange={(e) => setDate(e.target.value)}
//         />
//       </label>

//       <label>
//         Select Time:
//         <input
//           type="time"
//           value={time}
//           onChange={(e) => setTime(e.target.value)}
//         />
//       </label>

//       <p className="appointment-fee">
//   Consultation Fee: ₹{fee}
// </p>

//       <button
//         disabled={loading || !date || !time}
//         onClick={handleBook}
//       >
//         {loading ? "Booking..." : "Book Appointment"}
//       </button>
//     </div>
//   );
// };

// export default BookAppointment;


// src/features/appointments/BookAppointment.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AppointmentService from "./AppointmentService";
import ProfileService from "../profile/ProfileService";
import "../../styles/BookAppointment.css";

const BookAppointment = () => {
  const { doctorId } = useParams();
  const navigate = useNavigate();

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fee, setFee] = useState(0);

  // Fetch latest consultation fee from backend
  useEffect(() => {
    const fetchDoctorFee = async () => {
      try {
        const data = await ProfileService.getDoctorProfile(doctorId);
        setFee(data.consultationFee ?? 0);
      } catch (err) {
        console.error("Error fetching doctor fee:", err);
      }
    };
    fetchDoctorFee();
  }, [doctorId]);

  const handleBook = async () => {
    if (!date || !time) {
      setError("Please select both date and time.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      await AppointmentService.bookAppointment({
        doctor: doctorId,
        date,
        time,
        fee,
      });

      alert("Appointment booked successfully!");
      navigate("/appointments");
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || "Failed to book appointment");
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="book-appointment-card">
      <h2>Book Appointment</h2>

      {error && <p className="error-message">{error}</p>}

      <label>
        Select Date:
        <input
          type="date"
          value={date}
          min={today}
          onChange={(e) => setDate(e.target.value)}
        />
      </label>

      <label>
        Select Time:
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
      </label>

      <p className="appointment-fee">Consultation Fee: ₹{fee}</p>

      <button
        disabled={loading || !date || !time}
        onClick={handleBook}
      >
        {loading ? "Booking..." : "Book Appointment"}
      </button>
    </div>
  );
};

export default BookAppointment;