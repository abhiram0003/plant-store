import { useState, useEffect } from "react";
import { addPlant, getPlants, deletePlant } from "../services/api";

export default function AddPlant() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    categories: "",
    availability: true,
  });
  const [message, setMessage] = useState("");
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch all plants on mount
  useEffect(() => {
    fetchPlants();
  }, []);

  const fetchPlants = async () => {
    try {
      setLoading(true);
      const data = await getPlants();
      setPlants(data);
    } catch (err) {
      setMessage("❌ Failed to fetch plants.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        categories: form.categories.split(",").map((c) => c.trim()),
      };
      await addPlant(payload);
      setMessage("✅ Plant added successfully!");
      setForm({ name: "", price: "", categories: "", availability: true });
      fetchPlants(); // refresh list
    } catch (error) {
      setMessage("❌ Failed to add plant.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this plant?")) return;
    try {
      await deletePlant(id);
      setMessage("🗑️ Plant deleted successfully!");
      fetchPlants();
    } catch (err) {
      setMessage("❌ Failed to delete plant.");
    }
  };

  return (
    <div className="p-6 container">
      <h2 className="text-2xl font-bold mb-4">🌱 Manage Plants</h2>
      {message && (
        <div className="alert mb-3">
          {message}
        </div>
      )}

      {/* Add Plant Form */}
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md card mb-6">
        <input
          type="text"
          placeholder="Plant Name"
          className="input w-full"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Price"
          className="input w-full"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Categories (comma separated)"
          className="input w-full"
          value={form.categories}
          onChange={(e) => setForm({ ...form, categories: e.target.value })}
          required
        />
        <select
          className="select w-full"
          value={form.availability}
          onChange={(e) =>
            setForm({ ...form, availability: e.target.value === "true" })
          }
        >
          <option value="true">In Stock</option>
          <option value="false">Out of Stock</option>
        </select>
        <button className="button w-full">➕ Add Plant</button>
      </form>

      {/* Plant List */}
      <h3 className="text-xl font-semibold mb-4">🌿 Plant List</h3>
      {loading ? (
        <div className="row"><div className="spinner"></div>Loading...</div>
      ) : plants.length === 0 ? (
        <div className="empty">No plants found. Add some 🌱</div>
      ) : (
        <div className="grid">
          {plants.map((plant) => (
            <div key={plant._id} className="card">
              <h4 className="title">{plant.name}</h4>
              <p className="price">💰 ₹{plant.price}</p>
              <p className="muted">
                Categories: {plant.categories.join(", ")}
              </p>
              <span
                className={`pill ${
                  plant.availability ? "in" : "out"
                }`}
              >
                {plant.availability ? "In Stock" : "Out of Stock"}
              </span>
              <div className="row mt-3">
                <button
                  className="button secondary"
                  onClick={() => handleDelete(plant._id)}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
