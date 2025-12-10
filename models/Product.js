// models/Product.js
import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // MGNCHD1001 etc.
  name: { type: String, required: true },
  priceRange: { type: String },
  price: { type: Number }, // optional numeric
  images: [{ type: String }], // URLs
  fabric: String,
  description: String,
  care: String,
  topLength: String,
  bottomLength: String,
  sleeve: String,
  neck: String,
  shipping: String,
  category: String,
  createdAt: { type: Date, default: Date.now },
});

const Product = mongoose.model("Product", productSchema);
export default Product;
