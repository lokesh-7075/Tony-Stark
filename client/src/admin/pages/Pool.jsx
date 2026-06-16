import { useEffect, useState } from "react";
import api from "../../services/api";
import AdminLayout from "../components/AdminLayout";

const Pool = () => {
  const [slots, setSlots] = useState([]);
  const [time, setTime] = useState("");
  const [maxPeople, setMaxPeople] = useState("");

  const loadSlots = async () => {
    const res = await api.get("/hotel/pool"); // ✅ FIXED
    setSlots(res.data);
  };

  useEffect(() => {
    loadSlots();
  }, []);

  const createSlot = async () => {
    await api.post("/hotel/pool", {
      time,
      maxPeople
    });
    setTime("");
    setMaxPeople("");
    loadSlots();
  };

  const toggle = async (id) => {
  const res = await api.patch(`/hotel/pool/${id}/toggle`);

  setSlots(prev =>
    prev.map(s =>
      s._id === id ? { ...s, isAvailable: res.data.isAvailable } : s
    )
  );
};


  const remove = async (id) => {
    await api.delete(`/hotel/pool/${id}`);
    loadSlots();
  };

  return (
    <AdminLayout>
      <h2>Pool Slots</h2>

      <div className="card">
        <input
          placeholder="Time (e.g. 6AM - 7AM)"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <input
          placeholder="Max People"
          value={maxPeople}
          onChange={(e) => setMaxPeople(e.target.value)}
        />
        <button onClick={createSlot}>Add Slot</button>
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>Time</th>
            <th>Max People</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {slots.map((s) => (
            <tr key={s._id}>
              <td>{s.time}</td>
              <td>{s.maxPeople}</td>
              <td>
                <span className={`badge ${s.isAvailable ? "success" : "danger"}`}>
                  {s.isAvailable ? "Available" : "Closed"}
                </span>
              </td>
              <td>
                <button onClick={() => toggle(s._id)}>Toggle</button>
                <button onClick={() => remove(s._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminLayout>
  );
};

export default Pool;
