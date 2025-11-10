import { Router } from "express";
import Booking from "../models/Booking.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();
router.use(requireAuth, requireRole("admin", "editor"));

// GET all bookings
router.get("/", async (req, res) => {
  const list = await Booking.find().populate("guide").sort({ createdAt: -1 });
  res.json({ list });
});

// PATCH update status
router.patch("/:id", async (req, res) => {
  const { status } = req.body;
  const updated = await Booking.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );
  res.json({ success: true, updated });
});

export default router;
