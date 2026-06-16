import { useEffect, useState } from "react";
import api from "../../services/api";
import AdminLayout from "../components/AdminLayout";

const Dashboard = () => {
  const [stats, setStats] = useState({
    rooms: 0,
    bookings: 0,
    food: 0
  });

  useEffect(() => {
    api.get("/admin/stats").then((res) => setStats(res.data));
  }, []);

  return (
    <AdminLayout>
      <h1>Admin Dashboard</h1>

      <div className="grid">
        <div className="card">
          <h3>Rooms</h3>
          <p>{stats.rooms}</p>
        </div>

        <div className="card">
          <h3>Bookings</h3>
          <p>{stats.bookings}</p>
        </div>

        <div className="card">
          <h3>Dining Items</h3>
          <p>{stats.food}</p>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
