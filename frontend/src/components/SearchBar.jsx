import { useEffect, useMemo, useState } from "react";

export default function SearchBar({ value, onChange, placeholder = "Search plants (name or category)..." }) {
  const [local, setLocal] = useState(value || "");
  useEffect(() => setLocal(value || ""), [value]);

  const debounced = useMemo(() => {
    let t;
    return (v) => {
      setLocal(v);
      clearTimeout(t);
      t = setTimeout(() => onChange?.(v), 300);
    };
  }, [onChange]);

  return (
    <input
      className="input"
      placeholder={placeholder}
      value={local}
      onChange={(e) => debounced(e.target.value)}
    />
  );
}
