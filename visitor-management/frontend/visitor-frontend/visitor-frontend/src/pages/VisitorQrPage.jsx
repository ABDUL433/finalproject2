import { useParams, useNavigate } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";

export default function VisitorQrPage() {
  const { visitId } = useParams();
  const navigate = useNavigate();

  const qrPayload = JSON.stringify({ visitId: Number(visitId) });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md">

        <h2 className="text-2xl font-bold mb-4 text-green-700">
          ✅ OTP Verified
        </h2>

        <p className="mb-6 text-gray-600">
          Show this QR code at the <b>Security Gate</b>
        </p>

        <div className="flex justify-center bg-white p-4 rounded">
          <QRCodeCanvas
            value={qrPayload}
            size={220}
            includeMargin
          />
        </div>

        <p className="mt-4 text-sm text-gray-500">
          Visit ID: {visitId}
        </p>

        {/* ✅ DEMO BUTTON */}
        <button
          onClick={() => navigate("/gate")}
          className="mt-6 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Go to Gate (Demo)
        </button>

        <p className="mt-4 text-xs text-gray-400">
          In real systems, security scans the QR automatically
        </p>

      </div>
    </div>
  );
}
