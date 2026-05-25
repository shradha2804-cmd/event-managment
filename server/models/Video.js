import mongoose from "mongoose";

const videoSchema = new mongoose.Schema({
  title: String,
  file: String
}, { timestamps: true });

export default mongoose.model("Video", videoSchema);