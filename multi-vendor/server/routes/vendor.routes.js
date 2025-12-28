import express from "express";
import bcrypt from "bcrypt";
import Vendor from "../models/Vendor.js";
import Product from "../models/Product.js";
import multer from "multer";

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

const router = express.Router();

/* =========================
   Vendor Authentication
========================= */
// ✅ Get all products of a vendor

// Vendor Register
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    const existingVendor = await Vendor.findOne({ email });
    if (existingVendor) {
      return res.status(400).json({ message: "Vendor already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const vendor = new Vendor({
      name,
      email,
      password: hashedPassword,
      approved: false,
    });

    await vendor.save();

    res.status(201).json({
      success: true,
      message: "Vendor registered successfully",
      vendor,
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Vendor Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    const vendor = await Vendor.findOne({ email });
    if (!vendor) return res.status(401).json({ message: "Invalid email" });

    const isMatch = await bcrypt.compare(password, vendor.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid password" });

    res.status(200).json({
      success: true,
      message: "Login successful",
      vendor,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

/* =========================
   Vendor Products
========================= */

// ✅ Get all products of a vendor
// ✅ GET SINGLE PRODUCT (for edit)
router.get("/:vendorId/products/:productId", async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.productId,
      vendorId: req.params.vendorId,
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Get SINGLE product (for edit form) — SECURE
// Get vendor products

// Add product
// ✅ GET all products of a vendor (FOR DASHBOARD)
router.get("/:vendorId/products", async (req, res) => {
  try {
    const products = await Product.find({
      vendorId: req.params.vendorId,
    });

    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch products" });
  }
});

router.post("/:vendorId/products", upload.single("image"), async (req, res) => {
  console.log("BODY:", req.body);
  console.log("FILE:", req.file);

  const product = new Product({
    name: req.body.name,
    price: Number(req.body.price),
    category: req.body.category,
    stock: Number(req.body.stock),
    description: req.body.description,
    images: req.file ? [req.file.filename] : [],
    vendorId: req.params.vendorId,
  });

  await product.save();
  res.status(201).json(product);
});

// Update
router.put(
  "/:vendorId/products/:productId",
  upload.single("image"),
  async (req, res) => {
    const updated = await Product.findOneAndUpdate(
      { _id: req.params.productId, vendorId: req.params.vendorId },
      {
        ...req.body,
        ...(req.file && { images: [req.file.filename] }),
      },
      { new: true }
    );
    res.json(updated);
  }
);

// Delete
router.delete("/:vendorId/products/:productId", async (req, res) => {
  await Product.findOneAndDelete({
    _id: req.params.productId,
    vendorId: req.params.vendorId,
  });
  res.json({ message: "Deleted" });
});

export default router;
