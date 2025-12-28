import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function GateExit() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const verifyExit = async () => {
    if (!email) {
      setMessage("Please enter visitor email");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const res = await axios.post(
        "http://localhost:8080/api/gate/exit",
        null,
        { params: { email } }
      );

      setMessage(res.data);
      navigate("/gate-exit-success");

    } catch (err) {
      setMessage(err.response?.data || "Error recording exit");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-red-50">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6">
          Gate Exit Verification
        </h2>

        <input
          type="email"
          placeholder="Visitor Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        />

        <button
          onClick={verifyExit}
          disabled={loading}
          className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 disabled:opacity-50"
        >
          {loading ? "Recording Exit..." : "Verify Exit"}
        </button>

        {message && (
          <p className="mt-4 text-center font-medium text-gray-700">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
