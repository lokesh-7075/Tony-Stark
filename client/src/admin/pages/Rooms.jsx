import { useEffect, useState } from "react";
import api, { uploadConfig } from "../../services/api";
import AdminLayout from "../components/AdminLayout";
import "./Rooms.css";

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [images, setImages] = useState([]);

  const [form, setForm] = useState({
    title: "",
    type: "DELUXE",
    price: "",
    capacity: "",
    description: ""
  });

  const loadRooms = async () => {
    try {
      const res = await api.get("/hotel/rooms");
      setRooms(res.data || []);
    } catch (err) {
      console.error("Rooms fetch failed", err);
      setRooms([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRooms();
  }, []);

  /* CREATE ROOM */
  const createRoom = async (e) => {
    e.preventDefault();

    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, v));
    images.forEach((img) => data.append("images", img));

    await api.post("/hotel/rooms", data, uploadConfig);

    setForm({
      title: "",
      type: "DELUXE",
      price: "",
      capacity: "",
      description: ""
    });
    setImages([]);
    loadRooms();
  };

  /* ✅ FIXED TOGGLE */
  const toggleAvailability = async (id) => {
    const res = await api.patch(`/hotel/rooms/${id}/availability`);

    setRooms((prev) =>
      prev.map((room) =>
        room._id === id
          ? { ...room, isAvailable: res.data.isAvailable }
          : room
      )
    );
  };

  const deleteRoom = async (id) => {
    if (!window.confirm("Delete this room?")) return;
    await api.delete(`/hotel/rooms/${id}`);
    loadRooms();
  };

  return (
    <AdminLayout>
      <h2>Rooms</h2>

      {/* CREATE ROOM */}
      <form className="card" onSubmit={createRoom}>
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <select
          value={form.type}
          onChange={(e) =>
            setForm({ ...form, type: e.target.value })
          }
        >
          <option value="DELUXE">Deluxe</option>
          <option value="DOUBLE">Double</option>
          <option value="SINGLE">Single</option>
          <option value="SUITE">Suite</option>
        </select>

        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Capacity"
          value={form.capacity}
          onChange={(e) =>
            setForm({ ...form, capacity: e.target.value })
          }
        />

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <input
          type="file"
          multiple
          accept="image/*"
          onChange={(e) =>
            setImages([...e.target.files])
          }
        />

        <button>Add Room</button>
      </form>

      <hr />

      {loading && <p>Loading...</p>}
      {!loading && rooms.length === 0 && <p>No rooms found</p>}

      {/* ROOMS TABLE */}
      <table className="table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Type</th>
            <th>Price</th>
            <th>Capacity</th>
            <th>Image</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {rooms.map((r) => (
            <tr key={r._id}>
              <td>{r.title}</td>
              <td>{r.type}</td>
              <td>₹{r.price}</td>
              <td>{r.capacity}</td>
              <td>
                {r.images?.[0] ? (
                  <img
                    src={`http://localhost:5000${r.images[0]}`}
                    width="60"
                  />
                ) : (
                  "No Image"
                )}
              </td>
              <td>
                <span
                  className={`badge ${
                    r.isAvailable ? "success" : "danger"
                  }`}
                >
                  {r.isAvailable ? "Available" : "Unavailable"}
                </span>
              </td>
              <td>
                <button onClick={() => toggleAvailability(r._id)}>
                  Toggle
                </button>
                <button onClick={() => deleteRoom(r._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminLayout>
  );
};

export default Rooms;
