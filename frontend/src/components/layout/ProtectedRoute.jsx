import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ roles, children }) => {
  const { user, loading } = useSelector((state) => state.auth);


  if (loading) {
    return (
      <p style={{ textAlign: "center", marginTop: "20vh" }}>
        Loading...
      </p>
    );
  }


  if (!user) {
    return <Navigate to="/login" replace />;
  }

 
  if (roles && roles.length > 0) {
    const userRole = user.role?.toLowerCase();
    const allowedRoles = roles.map((r) => r.toLowerCase());

    if (!allowedRoles.includes(userRole)) {
      return (
        <p style={{ textAlign: "center", marginTop: "20vh", color: "red" }}>
          Access Denied
        </p>
      );
    }
  }


  return children;
};

export default ProtectedRoute;