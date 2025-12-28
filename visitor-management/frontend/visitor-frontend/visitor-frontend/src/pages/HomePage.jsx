import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6">
          Visitor Management System
        </h1>

        <button
          onClick={() => navigate("/register")}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Register Your Visit
        </button>
      </div>
    </div>
  );
}
