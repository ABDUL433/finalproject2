import { Routes, Route } from "react-router-dom";
import VendorDashboard from "./pages/vendor/VendorDashboard";
import AddProduct from "./pages/products/AddProduct";
import EditProduct from "./pages/vendor/EditProduct";
import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ProductList from "./pages/products/ProductList";
import ProductDetails from "./pages/products/ProductDetails";
import Wishlist from "./pages/Wishlist";

import VendorLogin from "./pages/vendor/VendorLogin";
import VendorRegister from "./pages/vendor/VendorRegister";



export default function App() {
  return (
    <Routes>

  {/* Vendor Auth */}
  <Route path="/vendor/login" element={<VendorLogin />} />
  <Route path="/vendor/register" element={<VendorRegister />} />
   <Route path="/vendor/:vendorId/dashboard" element={<VendorDashboard />} />

  {/* Vendor Pages */}
  

 <Route path="/vendor/:vendorId/add-product" element={<AddProduct />} />
 <Route path="/vendor/:vendorId/edit-product/:productId" element={<EditProduct />} />
 <Route path="/wishlist" element={<Wishlist />} />

  {/* Customer Pages */}
  <Route path="/" element={<Home />} />
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
 
  <Route path="/products" element={<ProductList />} />
  <Route path="/products/:id" element={<ProductDetails />} />

</Routes>

  );
}
