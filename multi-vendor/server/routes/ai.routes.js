import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

/**
 * AI Product Analysis (Mock AI – Smart Logic)
 */
router.post("/product-analysis", async (req, res) => {
  try {
    const { productId } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Simple AI logic
    let rating = 3.5;
    if (product.price < 20000) rating += 0.5;
    if (product.stock > 50) rating += 0.5;
    if (product.description.length > 100) rating += 0.5;

    if (rating > 5) rating = 5;

    const aiResponse = {
      name: product.name,
      rating: rating.toFixed(1),
      analysis: `
This product is categorized under "${product.category}".

Price Analysis:
The product is priced at ₹${product.price}, which is competitive in its category.

Stock Availability:
Currently available stock is ${product.stock}, indicating good inventory management.

Product Description Insight:
${product.description}

Overall AI Opinion:
This product is suitable for customers looking for reliability and value.
`,
    };

    res.json(aiResponse);
  } catch (err) {
    console.error("AI error:", err);
    res.status(500).json({ message: "AI analysis failed" });
  }
});

export default router;
