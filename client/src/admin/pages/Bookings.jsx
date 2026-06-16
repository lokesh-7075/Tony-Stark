import { useEffect, useState } from "react";
import api from "../../services/api";
import AdminLayout from "../components/AdminLayout";
import "./Bookings.css";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);

  const loadBookings = async () => {
    const res = await api.get("/bookings/admin");
    setBookings(res.data || []);
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const updateStatus = async (id, status) => {
    await api.patch(`/bookings/admin/${id}/status`, { status });
    loadBookings();
  };

  const renderActions = (b) => {
    /* ROOM */
    if (b.type === "ROOM") {
      if (b.status === "BOOKED") {
        return (
          <button
            className="action-btn checkin"
            onClick={() => updateStatus(b._id, "CHECKED_IN")}
          >
            Check-In
          </button>
        );
      }
      if (b.status === "CHECKED_IN") {
        return (
          <button
            className="action-btn checkout"
            onClick={() => updateStatus(b._id, "CHECKED_OUT")}
          >
            Check-Out
          </button>
        );
      }
    }

    /* FOOD */
    if (b.type === "FOOD") {
      if (b.status === "PENDING") {
        return (
          <button
            className="action-btn out"
            onClick={() => updateStatus(b._id, "OUT_FOR_DELIVERY")}
          >
            Out for Delivery
          </button>
        );
      }
      if (b.status === "OUT_FOR_DELIVERY") {
        return (
          <button
            className="action-btn delivered"
            onClick={() => updateStatus(b._id, "DELIVERED")}
          >
            Delivered
          </button>
        );
      }
    }

    /* POOL */
    if (b.type === "POOL") {
      if (b.status === "ACTIVE") {
        return (
          <button
            className="action-btn close"
            onClick={() => updateStatus(b._id, "INACTIVE")}
          >
            Close
          </button>
        );
      }
      if (b.status === "INACTIVE") {
        return (
          <button
            className="action-btn open"
            onClick={() => updateStatus(b._id, "ACTIVE")}
          >
            Open
          </button>
        );
      }
    }

    /* TABLE */
    if (b.type === "TABLE") {
      if (b.status === "ACTIVE") {
        return (
          <button
            className="action-btn cancel"
            onClick={() => updateStatus(b._id, "CANCELLED")}
          >
            Cancel
          </button>
        );
      }
    }

    return <span>-</span>;
  };

  return (
    <AdminLayout>
      <h2>All Bookings</h2>

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Type</th>
            <th>Details</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((b) => (
            <tr key={b._id}>
              <td>{b.name}</td>
              <td>{b.phone}</td>
              <td>{b.type}</td>

              <td>
                {b.room?.title ||
                  b.food?.name ||
                  (b.table && `Table #${b.table.tableNumber}`) ||
                  (b.pool && b.pool.time) ||
                  "-"}
              </td>

              <td>{new Date(b.createdAt).toLocaleDateString()}</td>

              <td>
                <span className={`status ${b.status.toLowerCase()}`}>
                  {b.status.replaceAll("_", " ")}
                </span>
              </td>

              <td>{renderActions(b)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminLayout>
  );
};

export default Bookings;