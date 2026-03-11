import React, { useEffect, useState } from "react";
import PatientService from "../../features/patients/PatientService";
import Pagination from "../../components/ui/Pagination";
import "../../styles/ManagePatients.css";

const ManagePatients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const patientsPerPage = 5;

  const [currentPage, setCurrentPage] = useState(() => {
    const savedPage = localStorage.getItem("currentPage");
    return savedPage ? parseInt(savedPage, 10) : 1;
  });

  const [editingPatient, setEditingPatient] = useState(null);
  const [updatedPatient, setUpdatedPatient] = useState({
    name: "",
    email: "",
    phone: "",
    bio: "",
    personalInfo: "",
    professionInfo: "",
    profilePhoto: "",
    profileFile: null,
  });

  // Fetch patients
  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await PatientService.getAllPatients();
        const patientsWithPhotos = res.map(p => ({
          ...p,
          profilePhoto: p.profilePhoto && !p.profilePhoto.startsWith("http")
            ? `http://localhost:5000/${p.profilePhoto}`
            : p.profilePhoto || "/images/default-profile.png",
          professionInfo: p.professionInfo || "",
        }));
        setPatients(patientsWithPhotos);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch patients.");
      } finally {
        setLoading(false);
      }
    };
    fetchPatients();
  }, []);

  // Save current page
  useEffect(() => {
    localStorage.setItem("currentPage", currentPage);
  }, [currentPage]);

  const totalPages = Math.ceil(patients.length / patientsPerPage);
  const indexOfLast = currentPage * patientsPerPage;
  const indexOfFirst = indexOfLast - patientsPerPage;
  const currentPatients = patients.slice(indexOfFirst, indexOfLast);

  const handlePageChange = (page) => setCurrentPage(page);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this patient?")) return;
    try {
      await PatientService.deletePatient(id);
      const updatedList = patients.filter(p => p._id !== id);
      setPatients(updatedList);
      if ((currentPage - 1) * patientsPerPage >= updatedList.length) {
        setCurrentPage(prev => Math.max(prev - 1, 1));
      }
    } catch (err) {
      console.error(err);
      alert("Delete failed!");
    }
  };

  const openEditModal = (patient) => {
    setEditingPatient(patient);
    setUpdatedPatient({
      name: patient.name || "",
      email: patient.email || "",
      phone: patient.phone || "",
      bio: patient.bio || "",
      personalInfo: patient.personalInfo || "",
      professionInfo: patient.professionInfo || "",
      profilePhoto: patient.profilePhoto || "/images/default-profile.png",
      profileFile: null,
    });
  };

  const handleChange = (field, value) => {
    setUpdatedPatient(prev => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUpdatedPatient(prev => ({
      ...prev,
      profileFile: file,
      profilePhoto: URL.createObjectURL(file),
    }));
  };

  const handleUpdate = async () => {
    try {
      const formData = new FormData();
      formData.append("name", updatedPatient.name);
      formData.append("email", updatedPatient.email);
      formData.append("phone", updatedPatient.phone);
      formData.append("bio", updatedPatient.bio);
      formData.append("personalInfo", updatedPatient.personalInfo);
      formData.append("professionInfo", updatedPatient.professionInfo);

      if (updatedPatient.profileFile) {
        formData.append("profilePhoto", updatedPatient.profileFile);
      }

      const updated = await PatientService.updatePatient(editingPatient._id, formData);

      const updatedWithPhoto = {
        ...updated,
        profilePhoto: updated.profilePhoto && !updated.profilePhoto.startsWith("http")
          ? `http://localhost:5000/${updated.profilePhoto}`
          : updated.profilePhoto || "/images/default-profile.png",
        professionInfo: updated.professionInfo || "",
      };

      setPatients(prev => prev.map(p => p._id === editingPatient._id ? updatedWithPhoto : p));
      setEditingPatient(null);
    } catch (err) {
      console.error(err);
      alert("Update failed!");
    }
  };

  if (loading) return <div className="loader">Loading patients...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="manage-container">
      <h2>Manage Patients</h2>

      {patients.length === 0 ? (
        <div className="no-data">No patients found.</div>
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
                  <th>Phone</th>
                  <th>Bio</th>
                  <th>Personal Info</th>
                  <th>Professional Info</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {currentPatients.map((p, idx) => (
                  <tr key={p._id}>
                    <td>{indexOfFirst + idx + 1}</td>
                    <td>
                      <img src={p.profilePhoto} alt={p.name} className="profile-photo" />
                    </td>
                    <td>{p.name}</td>
                    <td>{p.email || "onepatient@gmail.com"}</td>
                    <td>{p.phone || "9876543211"}</td>
                    <td>{p.bio || "N/A"}</td>
                    <td>{p.personalInfo || "N/A"}</td>
                    <td>{p.professionInfo || "N/A"}</td>
                    <td className="actions">
                      <button className="btn edit" onClick={() => openEditModal(p)}>Edit</button>
                      <button className="btn delete" onClick={() => handleDelete(p._id)}>Delete</button>
                    </td>
                  </tr>
                ))}

                {Array(patientsPerPage - currentPatients.length).fill("").map((_, idx) => (
                  <tr key={"empty-" + idx}>
                    <td>&nbsp;</td>
                    <td>&nbsp;</td>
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
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}

      {editingPatient && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Edit Patient</h3>
            <input type="text" placeholder="Name" value={updatedPatient.name} onChange={e => handleChange("name", e.target.value)} />
            <input type="email" placeholder="Email" value={updatedPatient.email} onChange={e => handleChange("email", e.target.value)} />
            <input type="text" placeholder="Phone" value={updatedPatient.phone} onChange={e => handleChange("phone", e.target.value)} />
            <input type="text" placeholder="Bio" value={updatedPatient.bio} onChange={e => handleChange("bio", e.target.value)} />
            <input type="text" placeholder="Personal Info" value={updatedPatient.personalInfo} onChange={e => handleChange("personalInfo", e.target.value)} />
            <input type="text" placeholder="Professional Info" value={updatedPatient.professionInfo} onChange={e => handleChange("professionInfo", e.target.value)} />

            <div className="photo-upload">
              <label>Profile Photo</label>
              <input type="file" accept="image/*" onChange={handleFileChange} />
              {updatedPatient.profilePhoto && <img src={updatedPatient.profilePhoto} alt="Preview" className="photo-preview" />}
            </div>

            <div className="modal-actions">
              <button className="btn save" onClick={handleUpdate}>Save</button>
              <button className="btn cancel" onClick={() => setEditingPatient(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagePatients;