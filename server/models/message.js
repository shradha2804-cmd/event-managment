import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
{
  name: String,
  email: String,
  message: String,
  eventType: String // ✅ NEW (inquiry purpose)
},
{ timestamps: true }
);

export default mongoose.model("Message", messageSchema);