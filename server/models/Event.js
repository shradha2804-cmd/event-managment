import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  name: String,
  venue: String
}, { timestamps: true });

export default mongoose.model("Event", eventSchema);