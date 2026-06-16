import { useState } from "react";
import api from "../../services/api";

const MyBookings = () => {
  const [phone, setPhone] = useState("");
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    const res = await api.get(`/bookings/my?phone=${phone}`);
    setBookings(res.data);
  };

  return (
    <div className="container">
      <h2>My Bookings</h2>

      <input
        placeholder="Enter phone number"
        onChange={(e) => setPhone(e.target.value)}
      />
      <button onClick={fetchBookings}>Search</button>

      {bookings.map((b) => (
        <div key={b._id} className="card">
          <p>Type: {b.type}</p>
          <p>Status: {b.status}</p>
        </div>
      ))}
    </div>
  );
};

export default MyBookings;
