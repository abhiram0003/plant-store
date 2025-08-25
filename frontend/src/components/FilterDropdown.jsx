const categories = ["Indoor", "Outdoor", "Succulent", "Air Purifying", "Home Decor"];

export default function FilterDropdown({ category, setCategory }) {
  return (
    <select
      className="border p-2 rounded mb-4"
      value={category}
      onChange={(e) => setCategory(e.target.value)}
    >
      <option value="">All Categories</option>
      {categories.map((cat, idx) => (
        <option key={idx} value={cat}>
          {cat}
        </option>
      ))}
    </select>
  );
}
