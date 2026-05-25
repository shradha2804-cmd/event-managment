import mongoose from "mongoose";

const packageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    price: { type: String, required: true },
    duration: { type: String, required: true },

    eventType: { type: String, required: true },

    // ✅ NEW (IMPORTANT)
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true
    },

    venue: {
      type: String,
      required: true
    },

    features: {
      type: [String],
      default: []
    },

    images: {
      type: [String],
      default: []
    }
  },
  { timestamps: true }
);

export default mongoose.model("Package", packageSchema);