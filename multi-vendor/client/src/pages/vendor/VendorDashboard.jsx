import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import './VendorDashboard.css'

export default function VendorDashboard() {
  const { vendorId } = useParams();
  const navigate = useNavigate();
  const getAIRating = (product) => {
  let rating = 3;

  if (product.description?.length > 150) rating += 1;
  if (product.stock > 20) rating += 0.5;
  if (product.price > 10000) rating += 0.5;

  return Math.min(rating, 5).toFixed(1);
};

  const [products, setProducts] = useState([]);
  const [showAlert, setShowAlert] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");

  // SHOW DESCRIPTION
  const showDescription = (product) => {
  const rating = getAIRating(product);

  setAlertTitle(product.name);
  setAlertMessage(`
${product.description}

⭐ AI Rating: ${rating} / 5
  `);

  setShowAlert(true);
};

  useEffect(() => {
    fetchProducts();
  }, [vendorId]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/vendor/${vendorId}/products`);
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteProduct = async (productId) => {
    if (!window.confirm("Are you sure to delete this product?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/vendor/${vendorId}/products/${productId}`);
      fetchProducts(); // refresh list
    } catch (err) {
      console.error(err);
      alert("Failed to delete product");
    }
  };

 const getAIAnalysis = async (productId) => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/ai/product-analysis",
      { productId }
    );

    alert(`
AI PRODUCT ANALYSIS

Name: ${res.data.name}
Rating: ⭐ ${res.data.rating} / 5

${res.data.analysis}
`);
  } catch (err) {
    alert("AI analysis failed");
    console.error(err);
  }
};





  return (
    <div className="vendor-container">
  <div className="header">
    <h2>Your Products</h2>
    <button className="add-btn" onClick={() => navigate(`/vendor/${vendorId}/add-product`)}>
      Add Product
    </button>
  </div>
  

  <table className="product-table">
    <thead>
      <tr>
        <th>Product</th>
        <th>Stock</th>
        <th>Image</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      {products.length === 0 ? (
        <tr>
          <td colSpan="4" className="empty">
            No products yet
          </td>
        </tr>
      ) : (
        products.map((p) => (
          <tr key={p._id}>
            <td>{p.name}</td>
            <td>{p.stock}</td>
            <td>
              {p.images && p.images.length > 0 ? (
                <img
                  src={`http://localhost:5000/uploads/${p.images[0]}`}
                  width="60"
                  alt={p.name}
                />
              ) : (
                "No Image"
              )}
            </td>
            <td className="actions">
              <button
                className="edit-btn"
                onClick={() => navigate(`/vendor/${vendorId}/edit-product/${p._id}`)}
              >
                Edit
              </button>
              <button
                className="delete-btn"
                onClick={() => handleDelete(p._id)}
              >
                Delete
              </button>
            <button
    className="desc-btn"
    onClick={() => showDescription(p)}
  >
    AI Info
  </button>
</td>

            
          </tr>
        ))
      )}
    </tbody>
  </table>
  {showAlert && (
  <div className="alert-overlay">
    <div className="alert-box">
      <h3>{alertTitle}</h3>
      <p>{alertMessage}</p>

      <button
        className="alert-btn"
        onClick={() => setShowAlert(false)}
      >
        OK
      </button>
    </div>
  </div>
)}

</div>



  );
}
