import React from "react";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Topbar from "./components/Topbar";
import PublicHome from "./pages/PublicHome";
import AdminLogin from "./pages/AdminLogin";
import AdminGuides from "./pages/AdminGuides";
import AdminBookings from "./pages/AdminBookings";

function RequireAuth({ children }) {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/admin" replace />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Topbar />
      <Routes>
        <Route path="/" element={<PublicHome />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route
          path="/admin/guides"
          element={
            <RequireAuth>
              <AdminGuides />
            </RequireAuth>
          }
        />
        <Route
          path="/admin/bookings"
          element={
            <RequireAuth>
              <AdminBookings />
            </RequireAuth>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
