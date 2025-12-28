import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import '../../styles/editProduct.css'


export default function EditProduct() {
  const { vendorId, productId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
    imageFile: null,
    oldImage: "",
  });

  useEffect(() => {
  axios
    .get(`http://localhost:5000/api/vendor/${vendorId}/products/${productId}`)
    .then((res) => {
      setForm({
        name: res.data.name,
        price: res.data.price,
        category: res.data.category,
        stock: res.data.stock,
        description: res.data.description,
        imageFile: null,
      });
    })
    .catch(console.error);
}, []);


  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setForm({ ...form, imageFile: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("price", form.price);
    fd.append("category", form.category);
    fd.append("stock", form.stock);
    fd.append("description", form.description);

    if (form.imageFile) {
      fd.append("image", form.imageFile);
    }

    try {
    await axios.put(
  `http://localhost:5000/api/vendor/${vendorId}/products/${productId}`,
  fd,
  { headers: { "Content-Type": "multipart/form-data" } }
);

      alert("Product updated successfully!");
      navigate(`/vendor/${vendorId}/dashboard`);
    } catch (err) {
      console.error(err);
      alert("Failed to update product");
    }
  };

  return (
  <div className="edit-container">
    <h2 className="edit-title">Edit Product</h2>

    <form className="edit-form" onSubmit={handleSubmit}>
      <label>Product Name</label>
      <input
        type="text"
        name="name"
        value={form.name}
        onChange={handleChange}
        required
      />

      <label>Price</label>
      <input
        type="number"
        name="price"
        value={form.price}
        onChange={handleChange}
        required
      />

      <label>Category</label>
      <input
        type="text"
        name="category"
        value={form.category}
        onChange={handleChange}
      />

      <label>Stock</label>
      <input
        type="number"
        name="stock"
        value={form.stock}
        onChange={handleChange}
      />

      <label>Description</label>
      <textarea
        name="description"
        rows="4"
        value={form.description}
        onChange={handleChange}
      />

      <label>Product Image</label>
      <input type="file" onChange={handleFileChange} />

      {form.imageFile && (
        <img
          src={URL.createObjectURL(form.imageFile)}
          className="preview-img"
          alt="preview"
        />
      )}

      <div className="btn-group">
        <button type="submit" className="update-btn">
          Update Product
        </button>

        <button
          type="button"
          className="cancel-btn"
          onClick={() => navigate(`/vendor/${vendorId}/dashboard`)}
        >
          Cancel
        </button>
      </div>
    </form>
  </div>
);

}
