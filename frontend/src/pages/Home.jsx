// src/pages/Home.jsx
import { useEffect, useState } from "react";
import { getPlants } from "../services/api";   // ✅ fixed import
import PlantCard from "../components/PlantCard";
import SearchBar from "../components/SearchBar";
import FilterDropdown from "../components/FilterDropdown";

export default function Home() {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    const loadPlants = async () => {
      try {
        setLoading(true);

        // ✅ getPlants already returns res.data, so no destructuring needed
        let plantsData = await getPlants();

        // ✅ simple client-side filtering for search/category
        if (search) {
          plantsData = plantsData.filter((plant) =>
            plant.name.toLowerCase().includes(search.toLowerCase())
          );
        }
        if (category) {
          plantsData = plantsData.filter(
            (plant) =>
              plant.category &&
              plant.category.toLowerCase() === category.toLowerCase()
          );
        }

        setPlants(plantsData);
      } catch (err) {
        setError("Failed to load plants");
      } finally {
        setLoading(false);
      }
    };

    loadPlants();
  }, [search, category]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">🌿 Plant Catalog</h2>
      <SearchBar search={search} setSearch={setSearch} />
      <FilterDropdown category={category} setCategory={setCategory} />

      {loading && <p>Loading plants...</p>}
      {error && <p className="text-red-500">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {plants.map((plant) => (
          <PlantCard key={plant._id} plant={plant} />
        ))}
      </div>
    </div>
  );
}
