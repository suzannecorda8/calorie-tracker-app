// 
import { useState, useEffect } from "react";
import axios from "axios";
import "./foodtracker.css";

/* 🔵 Circle Component */
function CalorieCircle({ total, consumed }) {
  const remaining = Math.max(total - consumed, 0);
  const percentage =
    total > 0 ? Math.min((consumed / total) * 100, 100) : 0;

  const radius = 70;
  const stroke = 12;
  const normalizedRadius = radius - stroke * 0.5;
  const circumference = normalizedRadius * 2 * Math.PI;

  const strokeDashoffset =
    circumference - (percentage / 100) * circumference;

  const color = consumed > total ? "red" : "#4CAF50";

  return (
    <div style={{ display: "flex", justifyContent: "center", margin: "20px" }}>
      <svg height={180} width={180}>
        
        {/* Background */}
        <circle
          stroke="#eee"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx="90"
          cy="90"
        />

        {/* Progress */}
        <circle
          stroke={color}
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={`${circumference} ${circumference}`}
          style={{
            strokeDashoffset,
            transition: "0.5s ease"
          }}
          strokeLinecap="round"
          r={normalizedRadius}
          cx="90"
          cy="90"
        />

        {/* Text */}
        <text
          x="50%"
          y="50%"
          dy="-5"
          textAnchor="middle"
          fontSize="16"
          fontWeight="bold"
        >
          {remaining}
        </text>

        <text
          x="50%"
          y="50%"
          dy="15"
          textAnchor="middle"
          fontSize="12"
        >
          kcal left
        </text>

      </svg>
    </div>
  );
}

/* 🔵 Main Component */
function Foodtracker() {
  const [food, setFood] = useState("");
  const [calories, setCalories] = useState("");
  const [items, setItems] = useState([]);
  const [limit, setLimit] = useState(2000);

  const totalCalories = items.reduce(
    (sum, item) => sum + Number(item.calories),
    0
  );

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = () => {
    axios
      .get("http://localhost:5000/foods")
      .then((res) => setItems(res.data));
  };

  const addFood = () => {
    if (!food || !calories) return;

    axios
      .post("http://localhost:5000/foods", {
        food,
        calories: Number(calories),
      })
      .then(() => {
        setFood("");
        setCalories("");
        fetchFoods();
      })
      .catch((err) => console.log("ERROR:", err));
  };

  const deleteFood = (id) => {
    axios
      .delete(`http://localhost:5000/delete/${id}`)
      .then(() => fetchFoods());
  };

  const resetAll = () => {
    axios
      .delete("http://localhost:5000/reset")
      .then(() => setItems([]));
  };

  return (
    <div>
      <h1 className="header">Calorie Tracker</h1>

      {/* 🔵 Circle UI */}
      <CalorieCircle total={limit} consumed={totalCalories} />

      <input
        className="foodinput"
        placeholder="Food"
        value={food}
        onChange={(e) => setFood(e.target.value)}
      />

      <input
        className="calorieinput"
        placeholder="Calories"
        value={calories}
        onChange={(e) => setCalories(e.target.value)}
      />

      <br /><br />

      <input
        className="limitinput"
        placeholder="Daily Calorie Limit"
        value={limit}
        onChange={(e) => setLimit(Number(e.target.value))}
      />

      <br /><br />

      <button className="add" onClick={addFood}>Add</button>
      <button className="reset" onClick={resetAll}>Reset</button>

      <h2 className="list">Food List</h2>

      <ol>
        {items.map((item) => (
          <li key={item._id}>
            {item.food} - {item.calories}
            <button
              className="delete"
              onClick={() => deleteFood(item._id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ol>

      <h2>Total Calories: {totalCalories}</h2>

      <p class="rem">Remaining Calories: {Math.max(limit - totalCalories, 0)}</p>

      {totalCalories > limit && (
        <p style={{ color: "red", fontWeight: "bold" }}>
          ⚠️ Daily calorie limit exceeded!
        </p>
      )}
    </div>
  );
}

export default Foodtracker;