export default function PlantCard({ plant }) {
  const cats = Array.isArray(plant.categories)
    ? plant.categories
    : String(plant.categories || "").split(",").map(s => s.trim()).filter(Boolean);

  return (
    <div className="card">
      <div className="row" style={{justifyContent:"space-between"}}>
        <h3 className="title">{plant.name}</h3>
        <span className={`pill ${plant.availability ? "in":"out"}`}>
          {plant.availability ? "In Stock" : "Out of Stock"}
        </span>
      </div>
      <div className="price">₹{Number(plant.price).toLocaleString("en-IN")}</div>
      <div className="badges">
        {cats.length ? cats.map((c,i) => <span className="badge" key={i}>{c}</span>)
        : <span className="muted">No categories</span>}
      </div>
    </div>
  );
}
