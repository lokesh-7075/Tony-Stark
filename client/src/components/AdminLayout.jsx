import AdminNavbar from "./AdminNavbar";
import Sidebar from "./Sidebar";
import Footer from "../../components/Footer";
import { useNavigate } from "react-router-dom";

const AdminLayout = ({ children }) => {
  const navigate = useNavigate();
  const auth = JSON.parse(localStorage.getItem("auth"));

  const logout = () => {
    localStorage.removeItem("auth");
    navigate("/admin/login");
  };

  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <Sidebar />
      </aside>

      <main className="admin-content">
        <AdminNavbar auth={auth} logout={logout} />

        {/* PAGE CONTENT */}
        {children}

        {/* ✅ FOOTER */}
        <Footer />
      </main>
    </div>
  );
};

export default AdminLayout;
