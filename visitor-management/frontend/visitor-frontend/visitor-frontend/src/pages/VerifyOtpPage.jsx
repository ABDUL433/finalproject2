import { useState } from "react";
import { verifyOtp } from "../api/OtpApi";
import { useNavigate } from "react-router-dom";

export default function VerifyOtpPage() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const handleVerify = async () => {
    const visitId = localStorage.getItem("visitId");

    console.log("VisitId from localStorage:", visitId);
    console.log("OTP entered by user:", otp);

    if (!visitId) {
      alert("Visit ID missing. Please restart flow.");
      return;
    }

    if (!otp) {
      alert("Please enter OTP");
      return;
    }

    try {
      await verifyOtp(visitId, otp);
      alert("OTP verified successfully");

      // ✅ Go to QR page
      navigate(`/qr/${visitId}`);

    } catch (err) {
      console.error(err);
      alert("Invalid OTP");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Verify OTP
        </h2>

        <input
          type="text"
          placeholder="Enter OTP"
          className="w-full border p-2 rounded mb-4"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <button
          onClick={handleVerify}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Verify OTP
        </button>
      </div>
    </div>
  );
}
