import { useEffect, useState } from "react";
import api from "../../services/api";
import Navbar from "../../components/Navbar";
import { useNavigate } from "react-router-dom";

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/hotel/rooms").then((res) => {
      setRooms(res.data.filter((r) => r.isAvailable));
    });
  }, []);

  return (
    <>
      <Navbar />
      <h2 style={{ padding: "20px" }}>Available Rooms</h2>

      <div className="grid">
        {rooms.map((room) => (
          <div key={room._id} className="card item-card">
            <img
              src={`http://localhost:5000${room.images?.[0]}`}
              alt={room.title}
            />

            <h4>{room.title}</h4>
            <p>₹{room.price} / night</p>
            <p>{room.capacity} Guests</p>

            <button
              onClick={() =>
                navigate(`/book?type=room&id=${room._id}`)
              }
            >
              Book Now
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default Rooms;
