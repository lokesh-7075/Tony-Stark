import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../../services/api";
import Navbar from "../../components/Navbar";

const Book = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const type = params.get("type"); // room | food | table | pool
  const id = params.get("id");

  const [item, setItem] = useState(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    checkIn: "",
    checkOut: ""
  });

  /* ✅ ONLY ROOM NEEDS FETCH */
  useEffect(() => {
    if (type !== "room" || !id) return;

    api
      .get(`/hotel/rooms/${id}`)
      .then((res) => setItem(res.data))
      .catch(() => alert("Room not found"));
  }, [type, id]);

  /* SUBMIT BOOKING */
  const submitBooking = async (e) => {
    e.preventDefault();

    try {
      await api.post("/bookings", {
      type: type.toUpperCase(), // food -> FOOD
      refId: id,
      name: form.name,
      phone: form.phone,
      quantity: 1,
      checkIn: type === "room" ? form.checkIn : undefined,
      checkOut: type === "room" ? form.checkOut : undefined,
      date: new Date()
}   );


      navigate("/payment");
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <h2>Confirm {type} Booking</h2>

        {/* ✅ SHOW ROOM DETAILS ONLY */}
        {type === "room" && item && (
          <div className="card">
            <h3>{item.title}</h3>
            <p>₹{item.price} / night</p>
            <p>Capacity: {item.capacity}</p>
          </div>
        )}

        <form onSubmit={submitBooking} className="card">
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

          {/* ROOM ONLY */}
          {type === "room" && (
            <>
              <input
                type="date"
                value={form.checkIn}
                onChange={(e) =>
                  setForm({ ...form, checkIn: e.target.value })
                }
                required
              />
              <input
                type="date"
                value={form.checkOut}
                onChange={(e) =>
                  setForm({ ...form, checkOut: e.target.value })
                }
                required
              />
            </>
          )}

          <button type="submit">Proceed to Payment</button>
        </form>
      </div>
    </>
  );
};

export default Book;
