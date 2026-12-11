
import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function ProtectRoute({ children, allowedRole }) {
  const { isLoggedIn, user, authLoading } =
    useContext(AuthContext);

  // Wait until authentication is restored
  if (authLoading) {
    return <div>Loading...</div>;
  }

  // Redirect if not logged in
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // Check user role
  if (allowedRole && user?.role !== allowedRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectRoute;
