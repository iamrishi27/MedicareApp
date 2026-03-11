// import React, { useEffect, useState } from "react";
// import DoctorService from "./DoctorService";
// import DoctorCard from "../../components/common/DoctorCard";
// import "../../styles/DoctorList.css";

// const DoctorList = () => {
//   const [doctors, setDoctors] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchDoctors = async () => {
//       try {
//         setLoading(true);
//         const data = await DoctorService.getAllDoctors();
       
//         setDoctors(
//           data.map((d) => ({ ...d, _id: d._id || d.id }))
//         );
//       } catch (err) {
//         if (err.response?.status === 403) {
//           setError("You do not have permission to view this content.");
//         } else {
//           setError(err.response?.data?.message || "Failed to fetch doctors.");
//         }
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDoctors();
//   }, []);

//   if (loading) return <p className="status-message">Loading doctors...</p>;
//   if (error) return <p className="status-message error">{error}</p>;
//   if (doctors.length === 0) return <p className="status-message">No doctors found.</p>;

//   return (
//     <div className="doctor-list-grid">
//       {doctors.map((doc) => (
//         <DoctorCard key={doc._id} doctor={doc} />
//       ))}
//     </div>
//   );
// };

// export default DoctorList;

import React, { useEffect, useState } from "react";
import DoctorService from "./DoctorService";
import DoctorCard from "../../components/common/DoctorCard";
import "../../styles/DoctorList.css";

const DoctorList = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);

        // Fetch doctors from backend
        const data = await DoctorService.getAllDoctors();

        // Ensure each doctor has _id and profilePhotoUrl
        const formattedDoctors = data.map((d) => ({
          ...d,
          _id: d._id || d.id,
          profilePhotoUrl:
            d.profilePhotoUrl ||
            (d.profilePhoto
              ? `${window.location.origin}/${d.profilePhoto}`
              : null),
        }));

        setDoctors(formattedDoctors);
      } catch (err) {
        console.error("[DoctorList] fetch error:", err);
        if (err.response?.status === 403) {
          setError("You do not have permission to view this content.");
        } else {
          setError(err.response?.data?.message || "Failed to fetch doctors.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  if (loading) return <p className="status-message">Loading doctors...</p>;
  if (error) return <p className="status-message error">{error}</p>;
  if (doctors.length === 0) return <p className="status-message">No doctors found.</p>;

  return (
    <div className="doctor-list-grid">
      {doctors.map((doc) => (
        <DoctorCard key={doc._id} doctor={doc} />
      ))}
    </div>
  );
};

export default DoctorList;