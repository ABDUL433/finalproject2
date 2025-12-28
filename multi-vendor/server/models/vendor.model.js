import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  stock: Number,
  images: [String],
  description: String,
  vendorId: { type: mongoose.Schema.Types.ObjectId, required: true },
}, { timestamps: true });


// Vendor Schema
const vendorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // hashed password
    shopName: { type: String, required: true },
    approved: { type: Boolean, default: false },
    products: [productSchema], // embedded product documents
  },
  { timestamps: true }
);

const Vendor = mongoose.model("Vendor", vendorSchema);
export default Vendor;
