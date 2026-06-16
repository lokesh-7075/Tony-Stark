import { NavLink, useNavigate } from "react-router-dom";
import { LABELS } from "../constants/labels";
import "../styles/navbar.css";
const Navbar = () => {
  const navigate = useNavigate();
  const auth = JSON.parse(localStorage.getItem("auth"));

  const logout = () => {
    localStorage.removeItem("auth");
    navigate("/");
  };

  const isAdmin =
    auth?.user?.role === "ADMIN" || auth?.user?.role === "SUPER_ADMIN";

  const linkClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar">
      {/* LEFT */}
      <div className="nav-left">
        {!isAdmin && (
          <>
            <NavLink to="/" className={linkClass}>Home</NavLink>
            <NavLink to="/rooms" className={linkClass}>Rooms</NavLink>
            <NavLink to="/dining" className={linkClass}>{LABELS.FOOD}</NavLink>
            <NavLink to="/tables" className={linkClass}>Tables</NavLink>
            <NavLink to="/pool" className={linkClass}>Pool</NavLink>
          </>
        )}

        {isAdmin && (
          <>
            <NavLink to="/admin/dashboard" className={linkClass}>Dashboard</NavLink>
            <NavLink to="/admin/rooms" className={linkClass}>Rooms</NavLink>
            <NavLink to="/admin/dining" className={linkClass}>Dining</NavLink>
            <NavLink to="/admin/tables" className={linkClass}>Tables</NavLink>
            <NavLink to="/admin/pool" className={linkClass}>Pool</NavLink>
            <NavLink to="/admin/bookings" className={linkClass}>Bookings</NavLink>

            {auth?.user?.role === "SUPER_ADMIN" && (
              <NavLink to="/admin/manage-admins" className={linkClass}>
                Manage Admins
              </NavLink>
            )}
          </>
        )}
      </div>

      {/* RIGHT */}
      {auth && (
        <div className="nav-right">
          <span>{auth.user?.name} ({auth.user?.role})</span>
          <button className="logout-btn" onClick={logout}>Logout</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
