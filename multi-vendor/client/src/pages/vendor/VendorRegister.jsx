import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function VendorRegister() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/vendor/register", form);
      navigate("/vendor/login");
    } catch (error) {
      alert("Vendor register failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-8 shadow-xl rounded-xl w-96">
        <h2 className="text-center text-2xl font-bold mb-6">Vendor Registration</h2>

        <form onSubmit={handleRegister} className="space-y-3">
          <input
            type="text"
            placeholder="Vendor Name"
            className="w-full p-3 border rounded"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            type="email"
            placeholder="Vendor Email"
            className="w-full p-3 border rounded"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button className="w-full bg-green-600 text-white p-3 rounded">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

