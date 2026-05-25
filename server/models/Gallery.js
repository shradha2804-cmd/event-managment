import mongoose from "mongoose";

const gallerySchema = new mongoose.Schema(
{
  title: String,
  category: String, // wedding / birthday / corporate
  image: String
},
{ timestamps: true } // ✅ added
);

export default mongoose.model("Gallery", gallerySchema);