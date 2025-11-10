import React from "react";

import { useEffect, useState } from "react";
import api from "../api/axios";
import AdminBookings from "./AdminBookings";

const blank = {
  name: "",
  city: "",
  experience: 1,
  languages: "Hindi,English",
  pricePerDay: 1000,
  phone: "",
  rating: 4.5,
  isActive: true,
};

export default function AdminGuides() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(blank);

  const load = async () => {
    const { data } = await api.get("/guides?limit=100");
    setItems(data.items);
  };
  useEffect(() => {
    load();
  }, []);

  const save = async () => {
    const payload = {
      ...form,
      languages: form.languages.split(",").map((s) => s.trim()),
    };
    await api.post("/admin/guides", payload);
    setForm(blank);
    load();
  };

  const del = async (id) => {
    await api.delete(`/admin/guides/${id}`);
    load();
  };

  return (
    <div style={{ maxWidth: 960, margin: "20px auto", padding: 16 }}>
      <h2>Guides (Admin)</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(6,1fr)",
          gap: 8,
          marginBottom: 12,
        }}
      >
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
        />
        <input
          placeholder="City"
          value={form.city}
          onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
        />
        <input
          type="number"
          placeholder="Exp"
          value={form.experience}
          onChange={(e) =>
            setForm((f) => ({ ...f, experience: +e.target.value }))
          }
        />
        <input
          placeholder="Languages (comma)"
          value={form.languages}
          onChange={(e) =>
            setForm((f) => ({ ...f, languages: e.target.value }))
          }
        />
        <input
          type="number"
          placeholder="Price/day"
          value={form.pricePerDay}
          onChange={(e) =>
            setForm((f) => ({ ...f, pricePerDay: +e.target.value }))
          }
        />
        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
        />
        <button onClick={save} style={{ gridColumn: "1/-1" }}>
          Add Guide
        </button>
      </div>

      <table
        width="100%"
        border="1"
        cellPadding="6"
        style={{ borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>City</th>
            <th>Exp</th>
            <th>Languages</th>
            <th>Rate</th>
            <th>Phone</th>
            <th>Rating</th>
            <th>Active</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((g) => (
            <tr key={g._id}>
              <td>{g.name}</td>
              <td>{g.city}</td>
              <td>{g.experience}</td>
              <td>{g.languages.join(", ")}</td>
              <td>₹{g.pricePerDay}</td>
              <td>{g.phone}</td>
              <td>{g.rating}</td>
              <td>{g.isActive ? "Yes" : "No"}</td>
              <td>
                <button onClick={() => del(g._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h1>Booking List</h1>
      <AdminBookings />
    </div>
  );
}
