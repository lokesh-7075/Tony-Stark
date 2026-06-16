import { useEffect, useState } from "react";
import api from "../../services/api";
import Navbar from "../../components/Navbar";

const Tables = () => {
  const [tables, setTables] = useState([]);
  const [bookingTableId, setBookingTableId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    phone: ""
  });

  /* LOAD TABLES */
  useEffect(() => {
    api.get("/hotel/tables").then((res) => {
      setTables(res.data);
    });
  }, []);

  /* BOOK TABLE */
  const bookTable = async (e) => {
    e.preventDefault();

    try {
      await api.post("/bookings", {
        type: "TABLE",
        refId: bookingTableId,
        name: form.name,
        phone: form.phone,
        date: new Date()
      });

      alert("Table booked successfully 🍽️");
      setBookingTableId(null);
      setForm({ name: "", phone: "" });
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <h2>Restaurant Tables</h2>

        <div className="grid">
          {tables.map((t) => (
            <div key={t._id} className="card item-card">
              {/* ✅ TABLE NUMBER */}
              <h4>Table #{t.tableNumber}</h4>

              {/* ✅ CAPACITY */}
              <p>Capacity: {t.capacity} Guests</p>

              {/* ✅ STATUS */}
              <span
                className={`badge ${
                  t.isAvailable ? "success" : "danger"
                }`}
              >
                {t.isAvailable ? "Available" : "Booked"}
              </span>

              {/* ✅ BOOK BUTTON */}
              {t.isAvailable && (
                <button
                  onClick={() => setBookingTableId(t._id)}
                >
                  Book Table
                </button>
              )}
            </div>
          ))}
        </div>

        {/* ✅ BOOKING FORM (POPUP STYLE SIMPLE) */}
        {bookingTableId && (
          <form onSubmit={bookTable} className="card">
            <h3>Confirm Table Booking</h3>

            <input
              placeholder="Your Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              required
            />

            <input
              placeholder="Phone Number"
              value={form.phone}
              onChange={(e) =>
                setForm({ ...form, phone: e.target.value })
              }
              required
            />

            <button type="submit">Confirm Booking</button>
            <button
              type="button"
              onClick={() => setBookingTableId(null)}
            >
              Cancel
            </button>
          </form>
        )}
      </div>
    </>
  );
};

export default Tables;
