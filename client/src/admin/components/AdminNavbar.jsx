import { NavLink } from "react-router-dom";
import { LABELS } from "../../constants/labels";
import { useAuth } from "../../context/AuthContext";
import "./AdminNavbar.css";

const AdminNavbar = () => {
  const { auth, logout } = useAuth();

  return (
    <nav className="admin-navbar">
      {/* LEFT */}
      <div className="admin-nav-left">
        <NavLink to="/admin/dashboard">Dashboard</NavLink>
        <NavLink to="/admin/rooms">Rooms</NavLink>
        <NavLink to="/admin/dining">{LABELS.FOOD}</NavLink>
        <NavLink to="/admin/tables">Tables</NavLink>
        <NavLink to="/admin/pool">Pool</NavLink>
        <NavLink to="/admin/bookings">Bookings</NavLink>

        {auth?.user?.role === "SUPER_ADMIN" && (
          <NavLink to="/admin/manage-admins">
            Manage Admins
          </NavLink>
        )}
      </div>

      {/* RIGHT */}
      <div className="admin-nav-right">
        <span className="admin-user">
          {auth?.user?.name} ({auth?.user?.role})
        </span>

        <button className="admin-logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default AdminNavbar;
