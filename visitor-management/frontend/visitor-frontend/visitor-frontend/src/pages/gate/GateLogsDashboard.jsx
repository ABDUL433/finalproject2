import { useEffect, useState } from "react";
import { getGateLogs } from "../../api/gateLogApi";
import { useNavigate } from "react-router-dom";

export default function GateLogsDashboard() {
  const [logs, setLogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    try {
      const res = await getGateLogs();
      setLogs(res.data);
    } catch (err) {
      console.error("Failed to load gate logs", err);
    }
  };

  return (
    <div className="p-8">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">
          🚪 Gate Logs Dashboard
        </h2>

        {/* ✅ BUTTON MUST BE INSIDE RETURN */}
        <button
          onClick={() => navigate("/gate-exit")}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Go to Gate Exit
        </button>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300 bg-white shadow rounded">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border">Name</th>
              <th className="p-3 border">Email</th>
              <th className="p-3 border">Purpose</th>
              <th className="p-3 border">Status</th>
              <th className="p-3 border">Gate In</th>
              <th className="p-3 border">Gate Out</th>
            </tr>
          </thead>

          <tbody>
            {logs.map((v) => (
              <tr key={v.id} className="text-center border-t">
                <td className="p-2">{v.visitor?.name}</td>
                <td className="p-2">{v.visitor?.email}</td>
                <td className="p-2">{v.purpose}</td>

                <td
                  className={`p-2 font-semibold ${
                    v.status === "ENTERED"
                      ? "text-green-600"
                      : v.status === "EXITED"
                      ? "text-gray-600"
                      : "text-yellow-600"
                  }`}
                >
                  {v.status}
                </td>

                <td className="p-2">
                  {v.gateInTime
                    ? new Date(v.gateInTime).toLocaleString()
                    : "-"}
                </td>

                <td className="p-2">
                  {v.gateOutTime
                    ? new Date(v.gateOutTime).toLocaleString()
                    : "-"}
                </td>
              </tr>
            ))}

            {logs.length === 0 && (
              <tr>
                <td colSpan="6" className="p-4 text-center text-gray-500">
                  No gate activity yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
