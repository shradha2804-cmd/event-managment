import Booking from "../models/Booking.js";
import Razorpay from "razorpay";
import { io } from "../index.js";

// ================= PAYMENT ORDER =================
export const createPaymentOrder = async (req, res) => {
  try {
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const { amount } = req.body;

    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: "event_" + Date.now(),
    });

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= CREATE BOOKING =================
export const createBooking = async (req, res) => {
  try {
    const { date, venue } = req.body;

    const existingBooking = await Booking.findOne({
      date,
      venue,
      status: { $ne: "Cancelled" },
    });

    if (existingBooking) {
      return res.status(400).json({
        message: "Venue already booked for this date",
      });
    }

    const booking = new Booking({
      ...req.body,
      paymentStatus: "Paid",
      status: "Pending",
      refundStatus: "Not Requested",
    });

    await booking.save();

    // 🔔 SOCKET EVENT
    io.emit("newBooking", {
      message: `New booking from ${booking.name}`,
      booking,
    });

    console.log("✅ newBooking emitted");

    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= GET ALL BOOKINGS =================
export const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= USER BOOKINGS =================
export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      email: req.params.email,
    }).sort({ createdAt: -1 });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= UPDATE STATUS =================
export const updateBooking = async (req, res) => {
  try {
    const updated = await Booking.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    // 🔔 SOCKET EVENT (STATUS CHANGE)
    io.emit("statusUpdate", {
      message: `Booking ${updated.status} for ${updated.name}`,
      booking: updated,
    });

    console.log("✅ statusUpdate emitted");

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= CANCEL BOOKING =================
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    if (booking.status === "Cancelled") {
      return res.status(400).json({
        message: "Already cancelled",
      });
    }

    const diffDays =
      (new Date(booking.date) - new Date()) /
      (1000 * 60 * 60 * 24);

    if (diffDays < 5) {
      return res.status(400).json({
        message: "Cancellation allowed only before 3 days",
      });
    }

    booking.status = "Cancelled";
    await booking.save();

    // 🔔 SOCKET EVENT
    io.emit("bookingCancelled", {
      message: `Booking cancelled by ${booking.name}`,
      booking,
    });

    console.log("✅ bookingCancelled emitted");

    res.json({
      message: "Booking cancelled successfully",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= USER REQUEST REFUND =================
export const requestRefund = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    if (booking.status !== "Cancelled") {
      return res.status(400).json({
        message: "Cancel booking first",
      });
    }

    if (booking.refundStatus === "Requested") {
      return res.status(400).json({
        message: "Refund already requested",
      });
    }

    if (booking.paymentStatus !== "Paid") {
      return res.status(400).json({
        message: "Payment not eligible for refund",
      });
    }

    booking.refundStatus = "Requested";
    await booking.save();

    // 🔔 SOCKET EVENT
    io.emit("refundRequest", {
      message: `Refund requested by ${booking.name}`,
      booking,
    });

    console.log("✅ refundRequest emitted");

    res.json({
      message: "Refund requested successfully",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= ADMIN APPROVE REFUND =================
export const approveRefund = async (req, res) => {
  try {
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    if (booking.refundStatus !== "Requested") {
      return res.status(400).json({
        message: "Refund not requested",
      });
    }

    const refund = await razorpay.payments.refund(
      booking.razorpay_payment_id,
      {
        amount: booking.amount * 100,
      }
    );

    booking.paymentStatus = "Refunded";
    booking.refundStatus = "Refunded";
    booking.refundId = refund.id;

    await booking.save();

    // 🔔 SOCKET EVENT
    io.emit("refundApproved", {
      message: `Refund approved for ${booking.name}`,
      booking,
    });

    console.log("✅ refundApproved emitted");

    res.json({
      message: "Refund approved successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};