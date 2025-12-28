import { useNavigate } from "react-router-dom";

export default function GateExitSuccess() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-red-100">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center">
        <h2 className="text-3xl font-bold text-red-600 mb-4">
          Exit Recorded
        </h2>

        <p className="mb-6">
          Visitor has successfully exited the premises.
        </p>

        <button
          onClick={() => navigate("/gate-exit")}
          className="bg-red-600 text-white px-6 py-2 rounded"
        >
          Back to Exit Gate
        </button>
      </div>
    </div>
  );
}
