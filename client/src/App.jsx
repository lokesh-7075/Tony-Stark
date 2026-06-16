import { Routes, Route } from "react-router-dom";

/* User */
import Home from "./user/pages/Home";
import Rooms from "./user/pages/Rooms";
import Food from "./user/pages/Food";
import Book from "./user/pages/Book";
import Payment from "./user/pages/Payment";
import Success from "./user/pages/Success";
import MyBookings from "./user/pages/MyBookings";
import UserTables from "./user/pages/Tables";
import UserPool from "./user/pages/Pool";

/* Admin */
import AdminLogin from "./admin/pages/AdminLogin";
import Dashboard from "./admin/pages/Dashboard";
import AdminRooms from "./admin/pages/Rooms";
import AdminFood from "./admin/pages/Food";
import AdminTables from "./admin/pages/Tables";
import AdminPool from "./admin/pages/Pool";
import Bookings from "./admin/pages/Bookings";
import ManageAdmins from "./admin/pages/ManageAdmins";

/* Layout */
import Footer from "./components/Footer";

/* Route Guards */
import ProtectedRoute from "./components/ProtectedRoute";
import SuperAdminRoute from "./admin/components/SuperAdminRoute";


function App() {
  return (
    <>
      <Routes>
        {/* ================= USER ================= */}
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/dining" element={<Food />} />
        <Route path="/book" element={<Book />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/success" element={<Success />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/tables" element={<UserTables />} />
        <Route path="/pool" element={<UserPool />} />

        {/* ================= ADMIN ================= */}
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/rooms"
          element={
            <ProtectedRoute>
              <AdminRooms />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/dining"
          element={
            <ProtectedRoute>
              <AdminFood />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/tables"
          element={
            <ProtectedRoute>
              <AdminTables />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/pool"
          element={
            <ProtectedRoute>
              <AdminPool />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/bookings"
          element={
            <ProtectedRoute>
              <Bookings />
            </ProtectedRoute>
          }
        />

        {/* ========== SUPER ADMIN ONLY ========== */}
        <Route
          path="/admin/manage-admins"
          element={
            <ProtectedRoute>
              <SuperAdminRoute>
                <ManageAdmins />
              </SuperAdminRoute>
            </ProtectedRoute>
          }
        />
      </Routes>

      {/* ✅ FOOTER (GLOBAL) */}
      <Footer />
    </>
  );
}

export default App;
