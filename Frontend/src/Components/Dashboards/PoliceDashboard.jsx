const PoliceDashboard = ({
  t,
  complaints,
  setComplaints
}) => {

  const handleApprove = (id) => {
    const updated = complaints.map((c) =>
      c.id === id ? { ...c, status: "verified" } : c
    );
    setComplaints(updated);
  };

  const handleReject = (id) => {
    const updated = complaints.map((c) =>
      c.id === id ? { ...c, status: "rejected" } : c
    );
    setComplaints(updated);
  };

  const pendingCases = complaints.filter(
    (c) => c.status === "pending"
  );

  return (
    <div>
      <h3 className="text-2xl font-bold text-purple-700 mb-6">
        {t.policeDashboard}
      </h3>

      <div className="bg-white rounded-xl shadow-md p-6 overflow-x-auto">
        <table className="w-full">
          <thead className="border-b-2 border-gray-300">
            <tr>
              <th className="text-left py-2 font-bold text-gray-700">
                {t.caseId}
              </th>
              <th className="text-left py-2 font-bold text-gray-700">
                {t.type}
              </th>
              <th className="text-left py-2 font-bold text-gray-700">
                {t.status}
              </th>
              <th className="text-left py-2 font-bold text-gray-700">
                {t.action}
              </th>
            </tr>
          </thead>

          <tbody>
            {pendingCases.length === 0 && (
              <tr>
                <td colSpan="4" className="py-6 text-center text-gray-500">
                  No pending cases
                </td>
              </tr>
            )}

            {pendingCases.map((complaint) => (
              <tr
                key={complaint.id}
                className="border-b border-gray-200 hover:bg-gray-50"
              >
                <td className="py-3 font-semibold text-purple-700">
                  {complaint.id}
                </td>

                <td className="py-3">
                  {complaint.type}
                </td>

                <td className="py-3">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded text-xs font-bold">
                    {t.pending}
                  </span>
                </td>

                <td className="py-3 flex gap-2">
                  <button
                    onClick={() => handleApprove(complaint.id)}
                    className="px-3 py-1 bg-green-500 text-white rounded text-sm font-bold hover:bg-green-600"
                  >
                    {t.approve}
                  </button>

                  <button
                    onClick={() => handleReject(complaint.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded text-sm font-bold hover:bg-red-600"
                  >
                    {t.reject}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PoliceDashboard;
