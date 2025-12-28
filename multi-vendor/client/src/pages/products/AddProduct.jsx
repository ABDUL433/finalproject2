import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const vendorId = localStorage.getItem("vendorId");

  const navigate = useNavigate();
   

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
    imageFile: null,
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleFileChange(e) {
    setForm({ ...form, imageFile: e.target.files[0] });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("price", form.price);
    fd.append("category", form.category);
    fd.append("stock", form.stock);
    fd.append("description", form.description);
    fd.append("image", form.imageFile);

    try {
     await axios.post(
  `http://localhost:5000/api/vendor/${vendorId}/products`,
  fd,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      navigate(`/vendor/${vendorId}/dashboard`);
    } catch (err) {
      console.error(err);
      alert("Error adding product");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 max-w-xl mx-auto">
      <input name="name" placeholder="Product Name" onChange={handleChange} className="border p-2 w-full mb-3" />

      <input name="price" placeholder="Price" onChange={handleChange} type="number" className="border p-2 w-full mb-3" />

      <input name="category" placeholder="Category" onChange={handleChange} className="border p-2 w-full mb-3" />

      <input name="stock" placeholder="Stock" onChange={handleChange} type="number" className="border p-2 w-full mb-3" />

      <textarea name="description" placeholder="Description" onChange={handleChange} className="border p-2 w-full mb-3" />

      <input type="file" name="image" accept="image/*" onChange={handleFileChange} className="border p-2 w-full" />

      {form.imageFile && (
        <img src={URL.createObjectURL(form.imageFile)} className="h-40 mt-2 rounded" />
      )}

      <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">Add Product</button>
    </form>
  );
}
