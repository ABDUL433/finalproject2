import express from "express";
import mongoose from "mongoose";
import Product from "../models/Product.js";
import multer from "multer";

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

/* ------------------------------------
   ✅ ADD PRODUCT (FORMDATA FIXED)
------------------------------------- */
router.post(
  "/add-product/:vendorId",
  upload.single("image"),
  async (req, res) => {
    try {
      const { vendorId } = req.params;

      if (!mongoose.Types.ObjectId.isValid(vendorId)) {
        return res.status(400).json({ message: "Invalid vendorId" });
      }

      // Multer correctly reads FormData text fields into req.body
      const { name, price, category, stock, description } = req.body;

      const newProduct = new Product({
        name,
        price,
        category,
        stock,
        description,
        vendorId: new mongoose.Types.ObjectId(vendorId),
        images: req.file ? [req.file.filename] : [],
      });

      await newProduct.save();
      res.status(201).json(newProduct);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error adding product" });
    }
  }
);

/* ------------------------------------
   ✅ GET ALL
------------------------------------- */
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------------------------
   ✅ GET BY ID
------------------------------------- */
router.get("/:id", async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid product ID" });
  }

  try {
    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ message: "Not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ------------------------------------
   ✅ UPDATE PRODUCT (Supports Image)
------------------------------------- */
router.put("/:id", upload.single("image"), async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid product ID" });
  }

  try {
    const updateData = {
      name: req.body.name,
      price: req.body.price,
      stock: req.body.stock,
    };

    if (req.file) {
      updateData.images = [req.file.filename];
    }

    const updatedProduct = await Product.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(updatedProduct);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/* ------------------------------------
   ❌ DELETE  
------------------------------------- */
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid ID" });
  }

  try {
    const deletedProduct = await Product.findByIdAndDelete(id);
    if (!deletedProduct) return res.status(404).json({ message: "Not found" });

    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
