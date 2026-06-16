import Navbar from "../../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  // Sidebar toggle
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <>
      <Navbar />

      {/* ☰ MENU ICON TOP LEFT */}
      <div
        className="menu-icon"
        onClick={() => setOpenSidebar(true)}
      >
        ☰
      </div>

      {/* RIGHT SIDEBAR */}
      <div className={`right-sidebar ${openSidebar ? "show-sidebar" : ""}`}>
        <div
          className="close-sidebar"
          onClick={() => setOpenSidebar(false)}
        >
          ✖
        </div>

        <button
          className="admin-login-btn"
          onClick={() => navigate("/admin/login")}
        >
          Admin Panel
        </button>
      </div>

      <div className="home-hero">
        <div className="hero-overlay">
          <h1>Tony Stark Hotel</h1>
          <p>Luxury • Comfort • Dining • Pool</p>
        </div>
      </div>
    </>
  );
};

export default Home;