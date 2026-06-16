import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <aside className="admin-sidebar">
      <h3 className="sidebar-title">Admin Panel</h3>

      <nav className="sidebar-links">
        <NavLink to="/admin/dashboard">Dashboard</NavLink>
        <NavLink to="/admin/rooms">Rooms</NavLink>
        <NavLink to="/admin/dining">Dining</NavLink>
        <NavLink to="/admin/tables">Tables</NavLink>
        <NavLink to="/admin/pool">Pool</NavLink>
        <NavLink to="/admin/bookings">Bookings</NavLink>
        <NavLink to="/admin/manage-admins">
          Manage Admins
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
