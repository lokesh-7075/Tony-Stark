import { NavLink } from "react-router-dom";

const AdminNavbar = ({ auth, logout }) => {
  return (
    <nav className="navbar">
      {/* LEFT */}
      <div className="nav-left">
        <NavLink to="/admin/dashboard">Dashboard</NavLink>
        <NavLink to="/admin/rooms">Rooms</NavLink>
        <NavLink to="/admin/dining">Dining</NavLink>
        <NavLink to="/admin/tables">Tables</NavLink>
        <NavLink to="/admin/pool">Pool</NavLink>
        <NavLink to="/admin/bookings">Bookings</NavLink>

        {auth?.user?.role === "SUPER_ADMIN" && (
          <NavLink to="/admin/manage-admins">Manage Admins</NavLink>
        )}
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        <span style={{ color: "#cbd5f5", fontWeight: 500 }}>
          {auth?.user?.name} ({auth?.user?.role})
        </span>

        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default AdminNavbar;
