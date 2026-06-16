import { useEffect, useState } from "react";
import api from "../../services/api";
import Navbar from "../../components/Navbar";
import { useNavigate } from "react-router-dom";

const Pool = () => {
  const [slots, setSlots] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/hotel/pool")   // ✅ FIXED (pool not pools)
      .then((res) => setSlots(res.data));
  }, []);

  const bookSlot = (slotId) => {
    navigate(`/book?type=pool&id=${slotId}`);
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h2>Swimming Pool Slots</h2>

        <div className="grid">
          {slots.map((s) => (
            <div key={s._id} className="card item-card">
              <h4>{s.time}</h4>
              <p>Max People: {s.maxPeople}</p>

              <span className={`badge ${s.isAvailable ? "success" : "danger"}`}>
                {s.isAvailable ? "Available" : "Closed"}
              </span>

              {s.isAvailable && (
                <button onClick={() => bookSlot(s._id)}>
                  Book Slot
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Pool;
