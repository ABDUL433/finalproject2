import express from "express";
import Vendor from "../models/Vendor.js";
import Product from "../models/Product.js";
import { auth } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/vendors", auth(["ADMIN"]), async (_, res) => {
  res.json(await Vendor.find());
});

router.put("/vendor/:id", auth(["ADMIN"]), async (req, res) => {
  await Vendor.findByIdAndUpdate(req.params.id, { approved: true });
  res.json({ message: "Vendor approved" });
});

router.put("/product/:id", auth(["ADMIN"]), async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, { approved: true });
  res.json({ message: "Product approved" });
});

export default router;
