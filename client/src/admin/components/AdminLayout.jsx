import AdminNavbar from "./AdminNavbar";
import Sidebar from "./Sidebar";
import "./AdminLayout.css";


const AdminLayout = ({ children }) => {
  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <Sidebar />
      </aside>

      <main className="admin-content">
        <AdminNavbar />
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;
