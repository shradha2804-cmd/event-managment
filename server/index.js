import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import http from "http";
import { Server } from "socket.io";

import packageRoutes from "./routes/packageRoutes.js";
import galleryRoutes from "./routes/galleryRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import testimonialRoutes from "./routes/testimonialRoutes.js";
import router from "./routes/UserRoutes.js";
import videoRoutes from "./routes/videoRoutes.js";
import eventRoutes from "./routes/EventRoutes.js";

const app = express();

// ✅ CREATE SERVER FOR SOCKET
const server = http.createServer(app);

// ✅ SOCKET.IO
export const io = new Server(server, {
  cors: {
    origin: "http://localhost:8000",
    methods: ["GET", "POST", "PUT"]
  }
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, ".env") });

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

// Routes
app.use("/api/packages", packageRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/users", router);
app.use("/api/events", eventRoutes);
app.use("/api/videos", videoRoutes);
app.use("/uploads", express.static("uploads"));// ✅ SOCKET CONNECTION
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

const PORT = process.env.PORT || 2000;

// ❌ DON'T USE app.listen
// ✅ USE server.listen
server.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});