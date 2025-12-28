import { useState } from "react";
import { registerVisit } from "../api/VisitApi";
import { useNavigate } from "react-router-dom";


export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [purpose, setPurpose] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();


  const handleSendOtp = async () => {
  if (!name || !email || !phone || !purpose) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await registerVisit({
      name,
      email,
      phone,
      purpose
    });

    alert("Visit registered. Please wait for reception approval.");
    navigate("/reception"); // or stay on same page

  } catch (err) {
    alert("Registration failed");
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Visitor Registration
        </h2>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full border p-2 rounded"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full border p-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Phone"
            className="w-full border p-2 rounded"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <input
            type="text"
            placeholder="Purpose of Visit"
            className="w-full border p-2 rounded"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
          />

          <button
            onClick={handleSendOtp}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Sending OTP..." : "Register "}
          </button>
        </div>
      </div>
    </div>
  );
}
