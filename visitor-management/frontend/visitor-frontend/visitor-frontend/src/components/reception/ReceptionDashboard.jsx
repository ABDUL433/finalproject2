import { useEffect, useState } from "react";
import {
  getPendingVisits,
  approveVisit,
  rejectVisit
} from "../../api/receptionApi";
import { useNavigate } from "react-router-dom";

 

export default function ReceptionDashboard() {
  const [visits, setVisits] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const loadVisits = async () => {
    try {
      const res = await getPendingVisits();
      setVisits(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load pending visits");
    }
  };

  useEffect(() => {
    loadVisits();
  }, []);

  const handleApprove = async (visitId) => {
  try {
    localStorage.setItem("visitId", visitId);
    await approveVisit(visitId);
    alert("Visit approved. OTP sent to visitor.");

    // ✅ move to OTP page
    navigate("/verify-otp");

  } catch (err) {
    alert("Approval failed");
  }
};


  const handleReject = async (visitId) => {
    try {
      await rejectVisit(visitId);
      loadVisits();
    } catch (err) {
      console.error("Reject failed:", err);
      alert("Reject failed");
    }
  };

  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-6">Pending Visits</h2>

      {error && <p className="text-red-600">{error}</p>}

      <table className="w-full border">
        <thead className="bg-gray-200">
          <tr>
            <th>Visitor Name</th>
            <th>Email</th>
            <th>Purpose</th>
            <th>Action</th>
          </tr>
        </thead>

      <tbody>
  {visits.map((v) => (
    <tr key={v.id} className="border-t">
      <td>{v.visitor.name}</td>
      <td>{v.visitor.email}</td>
      <td>{v.purpose}</td>
      <td className="space-x-2">

        {/* ✅ APPROVE BUTTON */}
     <button
  disabled={v.status !== "PENDING"}
  onClick={() => handleApprove(v.id)}
  className="bg-green-600 text-white px-3 py-1 rounded disabled:opacity-50"
>
  Approve
</button>

<button
  disabled={v.status !== "PENDING"}
  onClick={() => handleReject(v.id)}
  className="bg-red-600 text-white px-3 py-1 rounded disabled:opacity-50"
>
  Reject
</button>


      </td>
    </tr>
  ))}
</tbody>



      </table>
    </div>
  );
}
