// routes/productRoutes.js
import express from "express";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";

import multer from "multer";
const storage = multer.memoryStorage(); // use memory for cloudinary buffer
const upload = multer({ storage });

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProductById);

// protect these routes with auth middleware in real app
router.post("/", upload.array("images", 6), createProduct);
router.put("/:id", upload.array("images", 6), updateProduct);
router.delete("/:id", deleteProduct);

export default router;
