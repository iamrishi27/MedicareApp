import React, { useEffect, useState } from "react";
import AdminService from "./AdminService";
import Pagination from "../../components/ui/Pagination";
import "../../styles/ManageUsers.css"

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 5; 

  // ================== Fetch all users ==================
  useEffect(() => {
    let isMounted = true;

    const fetchUsers = async () => {
      try {
        console.log("🔹 Fetching users...");
        const data = await AdminService.getAllUsers();
        console.log("✅ Users API response:", data);

        if (!Array.isArray(data)) {
          console.warn("⚠️ API did not return an array:", data);
          if (isMounted) setError("API returned invalid data");
          return;
        }

        if (isMounted) setUsers(data);
      } catch (err) {
        console.error("❌ Error fetching users:", err);
        if (isMounted) setError("Failed to fetch users. Check console.");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchUsers();
    return () => (isMounted = false);
  }, []);

  // ================== Delete user ==================
  const handleDelete = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      console.log(`🔹 Deleting user ${userId}...`);
      await AdminService.deleteUser(userId);
      setUsers((prev) => prev.filter((u) => u._id !== userId));
      console.log(`✅ User ${userId} deleted`);
    } catch (err) {
      console.error("❌ Delete failed:", err);
      alert("Failed to delete user. Check console.");
    }
  };

  // ================== Update user ==================
  const handleUpdate = async (user) => {
    const newName = prompt("Enter new name for user:", user.name);
    if (!newName) return;

    try {
      console.log(`🔹 Updating user ${user._id}...`);
      const updated = await AdminService.updateUser(user._id, { name: newName });
      setUsers((prev) => prev.map((u) => (u._id === user._id ? updated : u)));
      console.log(`✅ User ${user._id} updated`, updated);
    } catch (err) {
      console.error("❌ Update failed:", err);
      alert("Failed to update user. Check console.");
    }
  };

  // ================== Pagination Logic ==================
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(users.length / usersPerPage);

  // ================== Render ==================
  if (loading) return <div className="paginated-loader">Loading users...</div>;
  if (error) return <div className="paginated-error">{error}</div>;
  if (!users || users.length === 0) return <div className="paginated-no-data">No users found.</div>;

  return (
    <div className="paginated-manage-container">
      <h2 className="paginated-page-title">Manage Users</h2>

      <div className="paginated-table-wrapper">
        <table className="paginated-users-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentUsers.map((user, index) => (
              <tr key={user._id}>
                <td>{indexOfFirstUser + index + 1}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td className="paginated-actions-cell">
                  <button className="paginated-btn edit" onClick={() => handleUpdate(user)}>
                    Edit
                  </button>
                  <button className="paginated-btn delete" onClick={() => handleDelete(user._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
    </div>
  );
};

export default ManageUsers;