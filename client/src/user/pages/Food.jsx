import { useEffect, useState } from "react";
import api from "../../services/api";
import Navbar from "../../components/Navbar";
import { useNavigate } from "react-router-dom";
import { LABELS } from "../../constants/labels";

const Food = () => {
  const [food, setFood] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/hotel/food").then((res) => setFood(res.data));
  }, []);

  return (
    <>
      <Navbar />
      <h2 style={{ padding: "20px" }}>{LABELS.FOOD}</h2>

      <div className="grid">
        {food.map((item) => (
          <div key={item._id} className="card item-card">
            <img
              src={`http://localhost:5000${item.image}`}
              alt={item.name}
            />
            <h4>{item.name}</h4>
            <p>₹{item.price}</p>

            <button
              onClick={() =>
                navigate(`/book?type=food&id=${item._id}`)
              }
            >
              Order
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default Food;
