import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
{
  name: String,
  email: String,
  phone: String,

  date: String,
  venue: String,            // ✅ NEW (important for event booking)
  eventType: String,        // ✅ wedding / birthday / corporate

  packageType: String,      // (keep if used in frontend)
  amount: Number,           // ✅ needed for payment/refund

  image: String,
  message: String,

  razorpay_payment_id: String, // ✅ for refund
  refundId: String,

  status: { type: String, default: "Pending" },
  paymentStatus: { type: String, default: "Pending" },

  refundStatus: {
    type: String,
    default: "Not Requested"
  }

},
{ timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);