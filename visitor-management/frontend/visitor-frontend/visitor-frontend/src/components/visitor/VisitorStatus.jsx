import { useState } from "react";
import { getVisitor } from "../../api/visitorApi";
import { useNavigate } from "react-router-dom";

export default function VisitorStatus() {
  const [email, setEmail] = useState("");
  const [visitor, setVisitor] = useState(null);
  const [error, setError] = useState("");
   const navigate = useNavigate();


  const handleCheckStatus = async () => {
  try {
    setError("");
    const res = await getVisitor(email);
    setVisitor(res.data);

    // ✅ NAVIGATE TO RECEPTION DASHBOARD
    navigate("/reception", { state: { visitor: res.data } });

  } catch (err) {
    setVisitor(null);
    setError("Visitor not found");
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-4">

        <h2 className="text-2xl font-bold text-center">
          Visitor Status
        </h2>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border px-4 py-2 rounded"
        />

        <button
          onClick={handleCheckStatus}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Check Status
        </button>

        {error && (
          <p className="text-red-600 text-center">{error}</p>
        )}

        {visitor && (
          <div className="border-t pt-4 space-y-2">
            <p><b>Name:</b> {visitor.name}</p>
            <p><b>Email:</b> {visitor.email}</p>
            <p><b>Purpose:</b> {visitor.purpose}</p>

            <p>
              <b>Status:</b>{" "}
              <span
                className={`font-bold ${
                  visitor.status === "APPROVED"
                    ? "text-green-600"
                    : visitor.status === "REJECTED"
                    ? "text-red-600"
                    : "text-yellow-600"
                }`}
              >
                {visitor.status}
              </span>
            </p>

            <p><b>Visit Date:</b> {visitor.visitDate}</p>
          </div>
        )}

      </div>
    </div>
  );
      }