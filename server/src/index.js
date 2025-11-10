import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import authRouter from "./routes/auth.js";
import guidesPublic from "./routes/guides.public.js";
import guidesAdmin from "./routes/guides.admin.js";
import bookingsPublic from "./routes/bookings.public.js";
import bookingsAdmin from "./routes/bookings.admin.js";

const app = express();
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api/auth", authRouter);
app.use("/api/guides", guidesPublic);
app.use("/api/admin/guides", guidesAdmin);
app.use("/api/bookings", bookingsPublic);
app.use("/api/admin/bookings", bookingsAdmin);

const PORT = process.env.PORT || 4000;
mongoose.connect(process.env.MONGO_URI).then(() => {
  app.listen(PORT, () => console.log("API listening on :" + PORT));
});
