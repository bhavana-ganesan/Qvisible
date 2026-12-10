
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

import "./App.css";

function MainLayout() {
  return (
    <div className="app-container">
      <Sidebar />

      <div className="app-main">
        <Navbar />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/queue" element={<Queue />} />
          <Route path="/history" element={<History />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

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
