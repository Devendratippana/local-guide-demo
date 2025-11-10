import React from "react";

import { useEffect, useState } from "react";
import api from "../api/axios";
import GuideCard from "../components/GuideCard";

export default function PublicHome() {
  const [city, setCity] = useState("");
  const [lang, setLang] = useState("");
  const [sort, setSort] = useState("rating-desc");
  const [items, setItems] = useState([]);

  const fetchGuides = async () => {
    const { data } = await api.get("/guides", {
      params: { city: city || undefined, lang: lang || undefined, sort },
    });
    setItems(data.items);
  };
  useEffect(() => {
    fetchGuides();
  }, [city, lang, sort]);

  return (
    <div style={{ maxWidth: 900, margin: "20px auto", padding: 16 }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 8,
          marginBottom: 12,
        }}
      >
        <input
          placeholder="City (e.g., Jaipur)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <input
          placeholder="Language (e.g., English)"
          value={lang}
          onChange={(e) => setLang(e.target.value)}
        />
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="rating-desc">Top Rated</option>
          <option value="price-asc">Price Low→High</option>
          <option value="price-desc">Price High→Low</option>
          <option value="rating-asc">Rating Low→High</option>
        </select>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))",
          gap: 12,
        }}
      >
        {items.map((g) => (
          <GuideCard key={g._id} g={g} />
        ))}
      </div>
    </div>
  );
}
