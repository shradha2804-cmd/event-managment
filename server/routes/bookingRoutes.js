import express from "express";
import {
  cancelBooking,
  createBooking,
  getBookings,
  getUserBookings,
  updateBooking,
  createPaymentOrder,
  requestRefund,
  approveRefund
} from "../controller/bookingController.js";

const router = express.Router();

// 💳 Payment
router.post("/create-order", createPaymentOrder);

// 📦 Booking
router.post("/", createBooking);
router.get("/", getBookings);
router.get("/user/:email", getUserBookings);
router.put("/:id", updateBooking);

// ❌ Cancel
router.put("/cancel/:id", cancelBooking);

// 💰 Refund
router.put("/refund/:id", requestRefund);
router.put("/approve-refund/:id", approveRefund);


export default router;