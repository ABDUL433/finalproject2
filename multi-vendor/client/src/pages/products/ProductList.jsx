import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">
      <h1 className="text-3xl font-bold text-center mb-10">
        🛍️ Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product._id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden"
          >
            {/* Image */}
        <img
  src={
    product.images?.length
      ? `http://localhost:5000/uploads/${product.images[0]}`
      : "/no-image.png"
  }
  alt={product.name}
  className="w-full h-48 object-cover rounded-t-xl bg-gray-200"
/>




            {/* Content */}
            <div className="p-4">
              <h2 className="text-lg font-semibold">{product.name}</h2>
              <p className="text-gray-500 text-sm mt-1">
                {product.category}
              </p>

              <div className="flex justify-between items-center mt-4">
                <span className="text-green-600 font-bold">
                  ₹{product.price}
                </span>

                <Link
                  to={`/products/${product._id}`}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
                >
                  View
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
