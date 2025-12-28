import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function GateSuccess() {
  const { state } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
  localStorage.removeItem("visitId"); // 🔥 CRITICAL
}, []);


  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md">

        <h2 className="text-2xl font-bold text-green-700 mb-4">
          ✅ Gate Entry Allowed
        </h2>

        <p className="mb-2">
          Visit ID: <b>{state?.visitId}</b>
        </p>

        <p className="text-gray-600 mb-6">
          You may proceed inside the premises.
        </p>

        <button
          onClick={() => navigate("/gate-logs")}
          className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
        >
          Done
        </button>

      </div>
    </div>
  );
}

