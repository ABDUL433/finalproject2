import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(data);
  }, []);

  const removeItem = (id) => {
    const updated = wishlist.filter((p) => p._id !== id);
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  if (!wishlist.length) {
    return <h2 className="text-center mt-20 text-gray-500">Wishlist is empty</h2>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">❤️ Your Wishlist</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {wishlist.map((p) => (
          <div key={p._id} className="bg-white shadow rounded-lg p-4">
            <img
              src={`http://localhost:5000/uploads/${p.images?.[0]}`}
              className="h-48 w-full object-cover rounded"
            />

            <h3 className="font-semibold mt-3">{p.name}</h3>
            <p className="text-green-600 font-bold">₹{p.price}</p>

            <div className="flex gap-2 mt-3">
              <button
                onClick={() => navigate(`/products/${p._id}`)}
                className="bg-blue-600 text-white px-3 py-1 rounded"
              >
                View
              </button>

              <button
                onClick={() => removeItem(p._id)}
                className="bg-red-600 text-white px-3 py-1 rounded"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

