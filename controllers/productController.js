// controllers/productController.js
import Product from "../models/Product.js";
import { uploadToCloudinary } from "../middleware/upload.js"; // if using cloudinary
// import { upload } from "../middleware/uploadLocal.js"; // if using local

// GET /api/products
export const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    next(err);
  }
};

// GET /api/products/:id
export const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findOne({ id: req.params.id });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

// POST /api/products  (multipart/form-data)
export const createProduct = async (req, res, next) => {
  try {
    const {
      id, name, priceRange, price, fabric, description, care, category,
      topLength, bottomLength, sleeve, neck, shipping,
    } = req.body;

    const images = [];

    if (req.files && req.files.length) {
      // If using Cloudinary:
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.buffer, "products");
        images.push(result.secure_url);
      }

      // If using local multer storage, use file.path (no cloudinary)
      // images.push(...req.files.map(f => `/uploads/${f.filename}`));
    }

    const product = new Product({
      id, name, priceRange, price, fabric, description, care, category,
      topLength, bottomLength, sleeve, neck, shipping,
      images
    });

    await product.save();
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
};

// PUT /api/products/:id
export const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findOne({ id: req.params.id });
    if (!product) return res.status(404).json({ message: "Product not found" });

    Object.assign(product, req.body);

    // handle uploaded files same as create (append or replace per your logic)
    if (req.files && req.files.length) {
      const images = [];
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.buffer, "products");
        images.push(result.secure_url);
      }
      product.images = images; // replace; or product.images.push(...images) to append
    }

    await product.save();
    res.json(product);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/products/:id
export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findOneAndDelete({ id: req.params.id });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
};
