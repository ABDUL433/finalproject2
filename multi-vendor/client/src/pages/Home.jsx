import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200 flex flex-col justify-center items-center px-6">
      
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">
        Multi-Vendor Product Catalogue
      </h1>

      <p className="text-gray-700 text-lg mb-10 text-center max-w-xl">
        Customers can explore products.  
        Vendors can manage and sell their own products.
      </p>

      {/* CUSTOMER SECTION */}
      <div className="w-full max-w-2xl bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 mb-6">
        <h2 className="text-2xl font-semibold mb-4 text-center text-blue-700">
          👤 Customer
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            to="/products"
            className="bg-blue-600 text-white py-3 rounded-lg text-center text-lg hover:bg-blue-700 transition"
          >
            Browse Products
          </Link>

          <Link
            to="/login"
            className="bg-gray-800 text-white py-3 rounded-lg text-center text-lg hover:bg-gray-900 transition"
          >
            Customer Login
          </Link>
        </div>
      </div>

      {/* VENDOR SECTION */}
      <div className="w-full max-w-2xl bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-semibold mb-4 text-center text-green-700">
          🏪 Vendor
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            to="/vendor/login"
            className="bg-green-600 text-white py-3 rounded-lg text-center text-lg hover:bg-green-700 transition"
          >
            Vendor Login
          </Link>

          <Link
            to="/vendor/register"
            className="bg-purple-600 text-white py-3 rounded-lg text-center text-lg hover:bg-purple-700 transition"
          >
            Vendor Register
          </Link>

          
        </div>
      </div>

    </div>
  );
}



