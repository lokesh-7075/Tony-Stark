import { useEffect, useState } from "react";
import api from "../../services/api";
import AdminLayout from "../components/AdminLayout";

const ManageAdmins = () => {
  const [admins, setAdmins] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  /* LOAD ADMINS */
  const loadAdmins = async () => {
    const res = await api.get("/admin/admins");
    setAdmins(res.data);
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  /* CREATE ADMIN */
  const createAdmin = async (e) => {
    e.preventDefault();

    await api.post("/admin/admins", form);
    setForm({ name: "", email: "", password: "" });
    loadAdmins();
  };

  /* TOGGLE ADMIN STATUS */
  const toggleStatus = async (id) => {
    await api.patch(`/admin/admins/${id}/status`);
    loadAdmins();
  };

  /* DELETE ADMIN */
  const deleteAdmin = async (id) => {
    if (!window.confirm("Delete this admin?")) return;

    await api.delete(`/admin/admins/${id}`);
    loadAdmins();
  };

  return (
    <AdminLayout>
      <h2>Manage Admins</h2>

      {/* CREATE ADMIN */}
      <form onSubmit={createAdmin} className="card">
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <input
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        <button type="submit">Add Admin</button>
      </form>

      <hr />

      {/* ADMIN LIST */}
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {admins.map((a) => (
            <tr key={a._id}>
              <td>{a.name}</td>
              <td>{a.email}</td>
              <td>
                <span
                  className={`badge ${
                    a.isActive ? "success" : "danger"
                  }`}
                >
                  {a.isActive ? "Active" : "Disabled"}
                </span>
              </td>
              <td>
                <button onClick={() => toggleStatus(a._id)}>
                  Toggle
                </button>
                <button onClick={() => deleteAdmin(a._id)}>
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

export default ManageAdmins;
