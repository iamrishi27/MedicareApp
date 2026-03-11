// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import DoctorService from "./DoctorService";
// import AppointmentCard from "../../components/common/AppointmentCard";
// import MedicalHistoryCard from "../../components/common/MedicalHistoryCard";
// import Loader from "../../components/ui/Loader";
// import "../../styles/DoctorDetails.css";

// const DoctorDetails = () => {
//   const { id } = useParams();
//   const [doctor, setDoctor] = useState(null);
//   const [appointments, setAppointments] = useState([]);
//   const [history, setHistory] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchDoctorDetails = async () => {
//       try {
//         setLoading(true);

//         const doctorData = await DoctorService.getDoctorById(id);
//         const appointmentData = await DoctorService.getDoctorAppointments(id);
//         const medicalHistory = await DoctorService.getDoctorMedicalHistory(id);

//         setDoctor(doctorData);
//         setAppointments(appointmentData || []);
//         setHistory(medicalHistory || []);
//       } catch (error) {
//         console.error("Error fetching doctor details:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDoctorDetails();
//   }, [id]);

//   if (loading) return <Loader />;
//   if (!doctor) return <p className="status-message">Doctor not found</p>;

//   return (
//     <div className="doctor-details-container">
//       <div className="doctor-info-card">
//         <img
//           src={doctor.profilePhoto || "/assets/images/default-doctor.png"}
//           alt={doctor.name}
//           className="doctor-photo"
//         />
//         <h2 className="doctor-name">{doctor.name}</h2>
//         <p><strong>Email:</strong> {doctor.email}</p>
//         <p><strong>Specialization:</strong> {doctor.specialization}</p>
//         <p><strong>Experience:</strong> {doctor.experience || "N/A"} years</p>
//         <p><strong>Phone:</strong> {doctor.phone || "N/A"}</p>
//         <p><strong>Address:</strong> {doctor.address || "N/A"}</p>
//         <p><strong>Professional Info:</strong> {doctor.professionalInfo || "N/A"}</p>
//       </div>

//       <div className="appointments-section">
//         <h3>Appointments</h3>
//         {appointments.length === 0 ? (
//           <p>No appointments found.</p>
//         ) : (
//           appointments.map((appt) => (
//             <AppointmentCard key={appt._id || appt.id} appointment={appt} />
//           ))
//         )}
//       </div>

//       <div className="medical-history-section">
//         <h3>Medical History</h3>
//         {history.length === 0 ? (
//           <p>No medical history available.</p>
//         ) : (
//           history.map((record) => (
//             <MedicalHistoryCard key={record._id || record.id} record={record} />
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default DoctorDetails;


import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DoctorService from "./DoctorService";
import AppointmentCard from "../../components/common/AppointmentCard";
import MedicalHistoryCard from "../../components/common/MedicalHistoryCard";
import Loader from "../../components/ui/Loader";
import "../../styles/DoctorDetails.css";

const DoctorDetails = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctorDetails = async () => {
      try {
        setLoading(true);

        const doctorData = await DoctorService.getDoctorById(id);
        // If you have a service for appointments
        const appointmentData =
          DoctorService.getDoctorAppointments
            ? await DoctorService.getDoctorAppointments(id)
            : [];
        const medicalHistory = await DoctorService.getDoctorMedicalHistory(id);

        setDoctor(doctorData);
        setAppointments(appointmentData || []);
        setHistory(medicalHistory || []);
      } catch (error) {
        console.error("Error fetching doctor details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctorDetails();
  }, [id]);

  if (loading) return <Loader />;
  if (!doctor) return <p className="status-message">Doctor not found</p>;

  return (
    <div className="doctor-details-container">
      <div className="doctor-info-card">
        <img
          src={doctor.profilePhotoUrl || "/assets/images/default-doctor.png"}
          alt={doctor.name}
          className="doctor-photo"
        />
        <h2 className="doctor-name">{doctor.name}</h2>
        <p><strong>Email:</strong> {doctor.email}</p>
        <p><strong>Specialization:</strong> {doctor.specialization || "N/A"}</p>
        <p><strong>Qualification:</strong> {doctor.qualification || "N/A"}</p>
        <p><strong>Experience:</strong> {doctor.experience || "N/A"} years</p>
        <p><strong>Consultation Fee:</strong> ₹{doctor.consultationFee || 0}</p>
        <p><strong>Hospital:</strong> {doctor.hospital || "N/A"}</p>
        <p><strong>Availability:</strong> {doctor.availability || "N/A"}</p>
        <p><strong>Phone:</strong> {doctor.phone || "N/A"}</p>
        <p><strong>Professional Info:</strong> {doctor.professionInfo || "N/A"}</p>
        <p><strong>Bio:</strong> {doctor.bio || "N/A"}</p>
      </div>

      <div className="appointments-section">
        <h3>Appointments</h3>
        {appointments.length === 0 ? (
          <p>No appointments found.</p>
        ) : (
          appointments.map((appt) => (
            <AppointmentCard key={appt._id || appt.id} appointment={appt} />
          ))
        )}
      </div>

      <div className="medical-history-section">
        <h3>Medical History</h3>
        {history.length === 0 ? (
          <p>No medical history available.</p>
        ) : (
          history.map((record) => (
            <MedicalHistoryCard key={record._id || record.id} record={record} />
          ))
        )}
      </div>
    </div>
  );
};

export default DoctorDetails;