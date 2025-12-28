import { useEffect, useState } from "react";
import axios from "axios";
import { useParams,useNavigate } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();


  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!product) return null;
  const handleBuyNow = (product) => {
  alert(`You have bought: ${product.name} for ₹${product.price}`);
};

  const addToWishlist = (product) => {
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  const handleBuyNow = (product) => {
  alert(`You have bought: ${product.name} for ₹${product.price}`);
};


  const exists = wishlist.find((p) => p._id === product._id);
  if (!exists) {
    wishlist.push(product);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }

  navigate("/wishlist");
};



  return (
    // ✅ PAGE BACKGROUND COLOR CHANGED HERE
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 flex justify-center items-center p-6">
      
      {/* ✅ PRODUCT CARD (WHITE) */}
      <div className="bg-white rounded-2xl shadow-xl max-w-5xl w-full p-8 grid md:grid-cols-2 gap-8">
        
        {/* Image */}
        <img
  src={
    product.images && product.images.length > 0
      ? `http://localhost:5000/uploads/${product.images[0]}`
      : "https://via.placeholder.com/400"
  }
  alt={product.name}
  className="w-full h-96 object-cover rounded-xl"
/>


        {/* Content */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <p className="text-gray-600 mb-4">{product.description}</p>

          <p className="text-green-600 text-2xl font-bold mb-6">
            ₹{product.price}
          </p>

          <div className="flex gap-4">
            

           <div className="flex gap-4">
  <button
     onClick={() => handleBuyNow(product)}
    className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
    
  >
    Buy Now
  </button>

  <button
  onClick={() => addToWishlist(product)}
  className="bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-700 transition"
>
  ❤️ Add to Wishlist
</button>

</div>




          </div>
        </div>

      </div>
    </div>
  );
}



