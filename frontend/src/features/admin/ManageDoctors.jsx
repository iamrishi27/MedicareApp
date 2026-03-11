import React, { useEffect, useState } from "react";
import DoctorService from "../../features/doctors/DoctorService";
import Pagination from "../../components/ui/Pagination";
import "../../styles/ManageDoctors.css";

const ManageDoctors = () => {
  // ===== States =====
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ===== Pagination =====
  const [currentPage, setCurrentPage] = useState(() => {
    const savedPage = localStorage.getItem("doctorCurrentPage");
    return savedPage ? parseInt(savedPage, 10) : 1;
  });
  const doctorsPerPage = 5;

  // ===== Editing doctor =====
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [updatedDoctor, setUpdatedDoctor] = useState({
    name: "",
    email: "",
    specialization: "",
    phone: "",
    profilePhoto: "",
    profileFile: null,
  });

  // ===== Fetch doctors =====
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const data = await DoctorService.getAllDoctors();
        if (!Array.isArray(data)) throw new Error("Invalid API response");

        const doctorsWithPhotos = data.map((d) => ({
          ...d,
          profilePhoto:
            d.profilePhoto && !d.profilePhoto.startsWith("http")
              ? `http://localhost:5000/${d.profilePhoto}?t=${new Date().getTime()}`
              : d.profilePhoto || "/images/default-profile.png",
        }));

        setDoctors(doctorsWithPhotos);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch doctors.");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  // ===== Save current page in localStorage =====
  useEffect(() => {
    localStorage.setItem("doctorCurrentPage", currentPage);
  }, [currentPage]);

  // ===== Pagination logic =====
  const totalPages = Math.ceil(doctors.length / doctorsPerPage);
  const indexOfLastDoctor = currentPage * doctorsPerPage;
  const indexOfFirstDoctor = indexOfLastDoctor - doctorsPerPage;
  const currentDoctors = doctors.slice(indexOfFirstDoctor, indexOfLastDoctor);

  const handlePageChange = (page) => setCurrentPage(page);

  // ===== Delete doctor =====
  const handleDelete = async (doctorId) => {
    if (!window.confirm("Are you sure you want to delete this doctor?")) return;

    try {
      await DoctorService.deleteDoctor(doctorId);
      const updatedDoctors = doctors.filter((d) => d._id !== doctorId);
      setDoctors(updatedDoctors);

      if ((currentPage - 1) * doctorsPerPage >= updatedDoctors.length) {
        setCurrentPage((prev) => Math.max(prev - 1, 1));
      }
    } catch (err) {
      console.error(err);
      alert("Delete failed!");
    }
  };

  // ===== Open edit modal =====
  const openEditModal = (doctor) => {
    setEditingDoctor(doctor);
    setUpdatedDoctor({
      name: doctor.name || "",
      email: doctor.email || "",
      specialization: doctor.specialization || "",
      phone: doctor.phone || "",
      profilePhoto: doctor.profilePhoto || "/images/default-profile.png",
      profileFile: null,
    });
  };

  // ===== Handle input changes =====
  const handleChange = (field, value) => {
    setUpdatedDoctor((prev) => ({ ...prev, [field]: value }));
  };

  // ===== Handle file upload =====
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUpdatedDoctor((prev) => ({
      ...prev,
      profileFile: file,
      profilePhoto: URL.createObjectURL(file),
    }));
  };

  // ===== Update doctor =====
  const handleUpdate = async () => {
    try {
      const formData = new FormData();
      formData.append("name", updatedDoctor.name);
      formData.append("email", updatedDoctor.email);
      formData.append("specialization", updatedDoctor.specialization);
      formData.append("phone", updatedDoctor.phone);
      if (updatedDoctor.profileFile) formData.append("profilePhoto", updatedDoctor.profileFile);

      const updated = await DoctorService.updateDoctor(editingDoctor._id, formData);

      const updatedWithPhoto = {
        ...updated,
        profilePhoto:
          updated.profilePhoto && !updated.profilePhoto.startsWith("http")
            ? `http://localhost:5000/${updated.profilePhoto}?t=${new Date().getTime()}`
            : updated.profilePhoto || "/images/default-profile.png",
      };

      setDoctors((prev) =>
        prev.map((d) => (d._id === editingDoctor._id ? updatedWithPhoto : d))
      );
      setEditingDoctor(null);
    } catch (err) {
      console.error(err);
      alert("Update failed!");
    }
  };

  if (loading) return <div className="loader">Loading doctors...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="manage-container">
      <h2>Manage Doctors</h2>

      {doctors.length === 0 ? (
        <div className="no-data">No doctors found.</div>
      ) : (
        <>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Profile</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Specialization</th>
                  <th>Phone</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentDoctors.map((d, idx) => (
                  <tr key={d._id}>
                    <td>{indexOfFirstDoctor + idx + 1}</td>
                    <td>
                      <img src={d.profilePhoto} alt={d.name} className="profile-photo" />
                    </td>
                    <td>{d.name}</td>
                    <td>{d.email || "doctor@example.com"}</td>
                    <td>{d.specialization || "N/A"}</td>
                    <td>{d.phone || "9876543210"}</td>
                    <td className="actions">
                      <button className="btn edit" onClick={() => openEditModal(d)}>Edit</button>
                      <button className="btn delete" onClick={() => handleDelete(d._id)}>Delete</button>
                    </td>
                  </tr>
                ))}

                {/* Empty rows for consistent table height */}
                {Array(doctorsPerPage - currentDoctors.length).fill("").map((_, idx) => (
                  <tr key={"empty-" + idx}>
                    <td>&nbsp;</td>
                    <td>&nbsp;</td>
                    <td>&nbsp;</td>
                    <td>&nbsp;</td>
                    <td>&nbsp;</td>
                    <td>&nbsp;</td>
                    <td>&nbsp;</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}

      {/* ===== Edit Modal ===== */}
      {editingDoctor && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Edit Doctor</h3>
            <input type="text" placeholder="Name" value={updatedDoctor.name} onChange={e => handleChange("name", e.target.value)} />
            <input type="email" placeholder="Email" value={updatedDoctor.email} onChange={e => handleChange("email", e.target.value)} />
            <input type="text" placeholder="Specialization" value={updatedDoctor.specialization} onChange={e => handleChange("specialization", e.target.value)} />
            <input type="text" placeholder="Phone" value={updatedDoctor.phone} onChange={e => handleChange("phone", e.target.value)} />

            <div className="photo-upload">
              <label>Profile Photo</label>
              <input type="file" accept="image/*" onChange={handleFileChange} />
              {updatedDoctor.profilePhoto && (
                <img src={updatedDoctor.profilePhoto} alt="Preview" className="photo-preview" />
              )}
            </div>

            <div className="modal-actions">
              <button className="btn save" onClick={handleUpdate}>Save</button>
              <button className="btn cancel" onClick={() => setEditingDoctor(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageDoctors;