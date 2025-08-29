import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    // ❌ No token → redirect to signup (frontend at 3000)
    window.location.href = "http://localhost:3000";
    return null;
  }

  // ✅ Token exists → allow access
  return children;
};

export default ProtectedRoute;
