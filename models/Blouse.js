import mongoose from "mongoose";

const blouseSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  image: String,
  images: [String],
  minPrice: Number,
  maxPrice: Number,
  materialTitle: String,
  description: String,
  specs: [String],
  shippingTime: String,
  shippingNote: String,
  points: [String],
  care: String,
  estimatedTime: String,
  note: String,
  finalNote: String,
});

export default mongoose.model("Blouse", blouseSchema);
