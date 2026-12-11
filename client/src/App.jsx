
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ProtectRoute from "./components/ProtectRoute";

import Dashboard from "./pages/Dashboard";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Queue from "./pages/Queue";
import History from "./pages/History";
import Login from "./pages/Login";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminOrders from "./pages/admin/AdminOrder.jsx";
import AdminMenu from "./pages/admin/AdminMenu";

import "./App.css";

function MainLayout() {
  return (
    <div className="app-container">
      <Sidebar />

      <div className="app-main">
        <Navbar />

        <Routes>
          {/* Student pages */}
          <Route path="/" element={<Dashboard />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/queue" element={<Queue />} />
          <Route path="/history" element={<History />} />

          {/* Admin Dashboard */}
          <Route
            path="/admin"
            element={
              <ProtectRoute allowedRole="admin">
                <AdminDashboard />
              </ProtectRoute>
            }
          />

          {/* Admin Orders Management */}
          <Route
            path="/admin/orders"
            element={
              <ProtectRoute allowedRole="admin">
                <AdminOrders />
              </ProtectRoute>
            }
          />

          {/* Admin Menu Management */}
          <Route
            path="/admin/menu"
            element={
              <ProtectRoute allowedRole="admin">
                <AdminMenu />
              </ProtectRoute>
            }
          />

          {/* Invalid routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      {/* Login page */}
      <Route path="/login" element={<Login />} />

      {/* Protected application */}
      <Route
        path="/*"
        element={
          <ProtectRoute>
            <MainLayout />
          </ProtectRoute>
        }
      />
    </Routes>
  );
}

export default App;
