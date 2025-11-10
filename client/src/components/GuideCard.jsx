import React, { useState } from "react";
import api from "../api/axios";

export default function GuideCard({ g }) {
  const [open, setOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [date, setDate] = useState("");

  const submit = async () => {
    if (!customerName || !customerPhone || !date) {
      return alert("Please fill all fields");
    }

    await api.post("/bookings", {
      guide: g._id,
      customerName,
      customerPhone,
      date,
    });

    alert("✅ Booking Request Sent!");
    setOpen(false);
    setCustomerName("");
    setCustomerPhone("");
    setDate("");
  };

  return (
    <>
      {/* CARD */}
      <div
        style={{
          border: "1px solid #e5e5e5",
          borderRadius: 14,
          padding: "16px",
          background: "#fff",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        {/* TOP */}
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <h3 style={{ margin: 0, fontSize: "18px", fontWeight: 600 }}>
              {g.name}
            </h3>
            <p style={{ margin: 0, fontSize: 13, opacity: 0.7 }}>
              {g.city} • {g.experience} yrs
            </p>
            <p style={{ margin: 0, fontSize: 13, opacity: 0.7 }}>
              Speaks: {g.languages?.join(", ")}
            </p>
          </div>

          <div
            style={{
              fontWeight: 600,
              padding: "6px 10px",
              borderRadius: 8,
              background: "#f5f5f5",
            }}
          >
            ₹{g.pricePerDay}/day
          </div>
        </div>

        {/* BUTTONS */}
        <div style={{ display: "flex", gap: 10 }}>
          <a
            href={`https://wa.me/91${g.phone}`}
            target="_blank"
            rel="noreferrer"
            style={{
              flex: 1,
              textAlign: "center",
              padding: "8px 12px",
              borderRadius: 8,
              background: "#25d366",
              color: "#fff",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            WhatsApp
          </a>

          <a
            href={`tel:+91${g.phone}`}
            style={{
              flex: 1,
              textAlign: "center",
              padding: "8px 12px",
              borderRadius: 8,
              background: "#007bff",
              color: "#fff",
              textDecoration: "none",
              fontWeight: 500,
            }}
          >
            Call
          </a>
        </div>

        {/* BOOKING BUTTON */}
        <button
          onClick={() => setOpen(true)}
          style={{
            marginTop: 6,
            padding: "8px",
            borderRadius: 8,
            background: "#ff8c00",
            border: "none",
            color: "#fff",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Request Booking
        </button>
      </div>

      {/* POPUP */}
      {open && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "#00000080",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 50,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: 20,
              borderRadius: 10,
              width: "90%",
              maxWidth: 350,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <h3 style={{ margin: 0 }}>Request Booking</h3>

            <input
              placeholder="Your Name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
            <input
              placeholder="Phone Number"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
            />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <button
              onClick={submit}
              style={{
                padding: "8px",
                borderRadius: 6,
                border: "none",
                background: "green",
                color: "#fff",
                fontWeight: 600,
              }}
            >
              Submit Request
            </button>

            <button
              onClick={() => setOpen(false)}
              style={{
                padding: "8px",
                borderRadius: 6,
                border: "none",
                background: "#ccc",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
}
