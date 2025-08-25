import { useMemo, useState } from "react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function AddPlantForm({ onCreated }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [availability, setAvailability] = useState(true);
  const [tags, setTags] = useState([]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });

  const canSubmit = useMemo(() => {
    return name.trim().length >= 2 && Number(price) >= 0 && tags.length > 0;
  }, [name, price, tags]);

  const addTag = (t) => {
    const v = t.trim();
    if (!v) return;
    if (tags.some(x => x.toLowerCase() === v.toLowerCase())) return;
    setTags([...tags, v]);
    setDraft("");
  };
  const removeTag = (i) => setTags(tags.filter((_,idx)=>idx!==i));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg({type:"", text:""});
    if (!canSubmit) {
      setMsg({type:"error", text:"Please fill all required fields correctly."});
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/plants`, {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({
          name: name.trim(),
          price: Number(price),
          categories: tags,
          availability,
        })
      });
      if (!res.ok) throw new Error("Failed to add plant");
      setMsg({type:"success", text:"✅ Plant added successfully"});
      setName(""); setPrice(""); setTags([]); setAvailability(true);
      onCreated?.();
    } catch (err) {
      setMsg({type:"error", text: err.message || "Something went wrong"});
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3 className="title">Add Plant (Admin)</h3>
      <div className="space" />

      <div className="row">
        <input className="input" placeholder="Plant name *" value={name} onChange={(e)=>setName(e.target.value)} />
        <input className="input" placeholder="Price (₹) *" type="number" min="0" value={price} onChange={(e)=>setPrice(e.target.value)} />
      </div>
      <div className="space" />

      <div>
        <div className="muted" style={{marginBottom:8}}>Categories *</div>
        <div className="tag-input">
          {tags.map((t,i)=>(
            <span className="tag" key={i}>{t}<button onClick={()=>removeTag(i)} title="Remove">✕</button></span>
          ))}
          <input
            value={draft}
            onChange={(e)=>setDraft(e.target.value)}
            placeholder="Type and press Enter..."
            onKeyDown={(e)=>{
              if (e.key === "Enter") { e.preventDefault(); addTag(draft); }
            }}
          />
        </div>
      </div>
      <div className="space" />

      <label className="row" style={{justifyContent:"space-between"}}>
        <span className="muted">Availability</span>
        <input type="checkbox" checked={availability} onChange={(e)=>setAvailability(e.target.checked)} />
      </label>

      <div className="space" />
      {msg.type === "error" && <div className="alert">{msg.text}</div>}
      {msg.type === "success" && <div className="alert" style={{background:"rgba(34,197,94,.14)", color:"#bbf7d0", borderColor:"rgba(34,197,94,.35)"}}>{msg.text}</div>}

      <div className="space" />
      <button className="button" disabled={loading || !canSubmit}>
        {loading ? "Adding..." : "Add Plant"}
      </button>
    </form>
  );
}
  