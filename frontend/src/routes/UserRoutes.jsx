// routes/UserRoutes.jsx
import { Routes, Route } from "react-router-dom";
import UserLayout from "../layouts/UserLayout";
import Dashboard from "../pages/user/Dashboard";
import ProtectedRoute from "../components/ProtectedRoute";

export default function UserRoutes() {
  return (
    <Routes>
      <Route
        path="/user/*"
        element={
          <ProtectedRoute role="user">
            <UserLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="profile" element={<div>Profile</div>} />
      </Route>
    </Routes>
  );
}
