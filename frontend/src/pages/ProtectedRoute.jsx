import React from "react";
// import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const token = localStorage.getItem("token");
  console.log("Protected token:", token);
  return token ? <Outlet /> : <Navigate to="/" replace />;
};

export default ProtectedRoute;
