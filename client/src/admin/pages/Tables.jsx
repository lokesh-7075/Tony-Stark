import { useEffect, useState } from "react";
import api from "../../services/api";
import AdminLayout from "../components/AdminLayout";

const Tables = () => {
  const [tables, setTables] = useState([]);
  const [form, setForm] = useState({
    tableNumber: "",
    capacity: ""
  });

  /* LOAD TABLES */
  const loadTables = async () => {
    const res = await api.get("/hotel/tables");
    setTables(res.data);
  };

  useEffect(() => {
    loadTables();
  }, []);

  /* CREATE TABLE */
  const createTable = async (e) => {
    e.preventDefault();

    await api.post("/hotel/tables", {
      tableNumber: Number(form.tableNumber),
      capacity: Number(form.capacity)
    });

    setForm({ tableNumber: "", capacity: "" });
    loadTables();
  };

  /* TOGGLE AVAILABILITY */
  const toggleAvailability = async (id) => {
  const res = await api.patch(`/hotel/tables/${id}/toggle`);

  setTables(prev =>
    prev.map(t =>
      t._id === id ? { ...t, isAvailable: res.data.isAvailable } : t
    )
  );
};


  /* DELETE TABLE */
  const deleteTable = async (id) => {
    if (!window.confirm("Delete this table?")) return;

    await api.delete(`/hotel/tables/${id}`);
    loadTables();
  };

  return (
    <AdminLayout>
      <h2>Dining Tables</h2>

      {/* ADD TABLE */}
      <form onSubmit={createTable} className="card">
        <input
          placeholder="Table Number"
          type="number"
          value={form.tableNumber}
          onChange={(e) =>
            setForm({ ...form, tableNumber: e.target.value })
          }
          required
        />

        <input
          placeholder="Capacity"
          type="number"
          value={form.capacity}
          onChange={(e) =>
            setForm({ ...form, capacity: e.target.value })
          }
          required
        />

        <button type="submit">Add Table</button>
      </form>

      <hr />

      {/* TABLE LIST */}
      <table className="table">
        <thead>
          <tr>
            <th>Table No</th>
            <th>Capacity</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {tables.map((t) => (
            <tr key={t._id}>
              <td>{t.tableNumber}</td>
              <td>{t.capacity}</td>
              <td>
                <span
                  className={`badge ${
                    t.isAvailable ? "success" : "danger"
                  }`}
                >
                  {t.isAvailable ? "Available" : "Occupied"}
                </span>
              </td>
              <td>
                <button onClick={() => toggleAvailability(t._id)}>
                  Toggle
                </button>
                <button onClick={() => deleteTable(t._id)}>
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

export default Tables;
