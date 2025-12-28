import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function VendorLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const loginVendor = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/vendor/login", {
        email,
        password,
      });

      if (res.data.success) {
        alert("Login Successful");

        // Save vendorId
        localStorage.setItem("vendorId", res.data.vendor._id);

        // DIRECTLY OPEN DASHBOARD UI
        navigate(`/vendor/${res.data.vendor._id}/dashboard`);
      }
    } catch (err) {
      alert("Invalid user email or password");
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 flex justify-center items-center">
      <div className="bg-white p-8 rounded-xl shadow-md w-96">
        <h2 className="text-2xl font-bold text-center mb-5">Vendor Login</h2>

        <form onSubmit={loginVendor} className="space-y-4">
          <input
            type="email"
            placeholder="Vendor Email"
            className="w-full p-3 border rounded"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="w-full bg-indigo-600 text-white p-3 rounded">
            Login
          </button>
        </form>

        <p className="mt-4 text-center">
          <a href="/vendor/register" className="text-blue-600">
            Register here
          </a>
        </p>
      </div>
    </div>
  );
}
