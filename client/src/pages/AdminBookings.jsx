import React from "react";
import { useEffect, useState } from "react";

import api from "../api/axios";

export default function AdminBookings() {
  const [list, setList] = useState([]);

  const load = async () => {
    const { data } = await api.get("/admin/bookings");
    setList(data.list);
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, status) => {
    await api.patch(`/admin/bookings/${id}`, { status });
    load();
  };

  return (
    <div style={{ maxWidth: 900, margin: "20px auto" }}>
      <h2>Bookings</h2>
      <table
        border="1"
        cellPadding="6"
        style={{ borderCollapse: "collapse", width: "100%" }}
      >
        <thead>
          <tr>
            <th>Guide</th>
            <th>Customer</th>
            <th>Phone</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {list.map((b) => (
            <tr key={b._id}>
              <td>{b.guide?.name}</td>
              <td>{b.customerName}</td>
              <td>{b.customerPhone}</td>
              <td>{b.date}</td>
              <td>{b.status}</td>
              <td>
                <button
                  style={{
                    backgroundColor: "green",
                    border: "none",
                    borderRadius: "2px",
                    color: "white",
                    padding: "5px",
                  }}
                  onClick={() => updateStatus(b._id, "approved")}
                >
                  Approve
                </button>
                <button
                  style={{ backgroundColor: "red" }}
                  onClick={() => updateStatus(b._id, "rejected")}
                >
                  Reject
                </button>
                <button
                  style={{ backgroundColor: "blue" }}
                  onClick={() => updateStatus(b._id, "completed")}
                >
                  Done
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
