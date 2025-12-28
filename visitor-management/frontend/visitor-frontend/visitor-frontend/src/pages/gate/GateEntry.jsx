import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function GateEntry() {
  const [qrData, setQrData] = useState("");
  const [mode, setMode] = useState("IN"); // IN or OUT
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate(); // ✅ FIXED

  const verifyGate = async () => {
    try {
      setLoading(true);
      setMessage("");

      // ✅ Parse QR payload
      const parsed = JSON.parse(qrData);
      const visitId = Number(parsed.visitId);

      if (!visitId) {
        setMessage("❌ Invalid QR data");
        return;
      }

      const url =
        mode === "IN"
          ? "http://localhost:8080/api/gate/in"
          : "http://localhost:8080/api/gate/out";

      const res = await axios.post(url, { visitId });

      setMessage(res.data);

      // ✅ Navigate after success
      if (mode === "IN") {
        navigate("/gate-success", { state: { visitId } });
      } else {
        navigate("/gate-exit-success", { state: { visitId } });
      }

    } catch (err) {
      console.error(err);
      setMessage("❌ Gate operation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">

        <h2 className="text-2xl font-bold text-center mb-6">
          🚪 Gate Entry
        </h2>

        <select
          value={mode}
          onChange={(e) => setMode(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        >
          <option value="IN">Gate IN</option>
          <option value="OUT">Gate OUT</option>
        </select>

        <textarea
          rows="3"
          placeholder='Paste QR data e.g. {"visitId":18}'
          value={qrData}
          onChange={(e) => setQrData(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        />

        <button
          onClick={verifyGate}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Verifying..." : "Verify Gate"}
        </button>

        {message && (
          <p className="mt-4 text-center font-semibold">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
