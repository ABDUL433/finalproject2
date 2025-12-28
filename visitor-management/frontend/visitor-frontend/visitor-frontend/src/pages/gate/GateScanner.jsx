import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function GateScanner() {
  const scannerRef = useRef(null);
  const [mode, setMode] = useState("IN"); // IN / OUT
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const scanner = new Html5Qrcode("qr-reader");

    scanner.start(
      { facingMode: "environment" }, // back camera
      { fps: 10, qrbox: 250 },
      async (decodedText) => {
        try {
          scanner.stop();

          // ✅ Parse QR payload
          const parsed = JSON.parse(decodedText);
          const visitId = Number(parsed.visitId);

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
          setMessage("❌ Invalid QR or Gate denied");
          scanner.start({ facingMode: "environment" }, { fps: 10, qrbox: 250 });
        }
      },
      () => {}
    );

    scannerRef.current = scanner;

    return () => {
      if (scannerRef.current) {
        scannerRef.current.stop().catch(() => {});
      }
    };
  }, [mode, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md text-center">

        <h2 className="text-2xl font-bold mb-4">
          🚪 Gate {mode}
        </h2>

        <select
          value={mode}
          onChange={(e) => setMode(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        >
          <option value="IN">Gate IN</option>
          <option value="OUT">Gate OUT</option>
        </select>

        {/* CAMERA VIEW */}
        <div
          id="qr-reader"
          className="w-full border rounded mb-4"
        />

        {message && (
          <p className="mt-3 font-semibold">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
