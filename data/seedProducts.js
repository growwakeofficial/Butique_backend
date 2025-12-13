// data/seedProducts.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";

dotenv.config();
connectDB();

const PRODUCTS = [
  {
    id: "MGNCHD1001",
    name: "Cotton Chudidar",
    priceRange: "₹1,350.00 – ₹1,450.00",
    images: ["/chudidars/cotton.webp"],
    fabric: "Viscose Georgette slit top",
    description: "Sample product",
  },
  // … add more
];

const importData = async () => {
  try {
    await Product.deleteMany({});
    await Product.insertMany(PRODUCTS);
    console.log("Data imported");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

importData();
