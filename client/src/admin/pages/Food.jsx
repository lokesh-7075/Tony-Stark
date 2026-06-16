import { useEffect, useState } from "react";
import api, { uploadConfig } from "../../services/api";
import AdminLayout from "../components/AdminLayout";
import "./Food.css";

const Food = () => {
  const [food, setFood] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: ""
  });
  const [image, setImage] = useState(null);

  const fetchFood = async () => {
    try {
      const res = await api.get("/hotel/food");
      console.log("ADMIN FOOD RESPONSE:", res.data);
      setFood(res.data || []);
    } catch (err) {
      console.error("Food fetch failed", err);
      setFood([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFood();
  }, []);

  const submitFood = async (e) => {
    e.preventDefault();

    if (!image || !form.name || !form.price) return;

    const data = new FormData();
    data.append("name", form.name);
    data.append("price", form.price);
    data.append("description", form.description);
    data.append("image", image);

    await api.post("/hotel/food", data, uploadConfig);
    setForm({ name: "", price: "", description: "" });
    setImage(null);
    fetchFood();
  };

  const toggleAvailability = async (id) => {
  const res = await api.patch(`/hotel/food/${id}/availability`);

  setFood(prev =>
    prev.map(f =>
      f._id === id ? { ...f, isAvailable: res.data.isAvailable } : f
    )
  );
};


  return (
    <AdminLayout>
      <h2>Admin Dining</h2>

      <form onSubmit={submitFood} className="card">
        <input placeholder="Food name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input type="number" placeholder="Price" value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <input placeholder="Description" value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input type="file" accept="image/*"
          onChange={(e) => setImage(e.target.files[0])} />
        <button>Add Food</button>
      </form>

      <hr />

      {loading && <p>Loading...</p>}

      {!loading && food.length === 0 && <p>No food found</p>}

      <div className="grid">
        {food.map((item) => (
          <div key={item._id} className="card item-card">
            <img
              src={`http://localhost:5000${item.image}`}
              alt={item.name}
              style={{ height: 160, objectFit: "cover" }}
            />
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>
            <span className={`badge ${item.isAvailable ? "success" : "danger"}`}>
              {item.isAvailable ? "Available" : "Unavailable"}
            </span>
            <button onClick={() => toggleAvailability(item._id)}>
              Toggle Availability
            </button>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
};

export default Food;
