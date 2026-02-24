const UserDashboard = ({
  t,
  complaints
}) => {

  const totalComplaints = complaints.length;
  const pendingCount = complaints.filter(
    (c) => c.status === "pending"
  ).length;

  const verifiedCount = complaints.filter(
    (c) => c.status === "verified"
  ).length;

  return (
    <div>
      <h3 className="text-2xl font-bold text-purple-700 mb-6">
        {t.userDashboard}
      </h3>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-purple-700">
          <h4 className="text-gray-600 text-sm mb-2">
            {t.complaints}
          </h4>
          <p className="text-3xl font-bold text-purple-700">
            {totalComplaints}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-yellow-500">
          <h4 className="text-gray-600 text-sm mb-2">
            {t.pending}
          </h4>
          <p className="text-3xl font-bold text-yellow-600">
            {pendingCount}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500">
          <h4 className="text-gray-600 text-sm mb-2">
            {t.verified}
          </h4>
          <p className="text-3xl font-bold text-green-600">
            {verifiedCount}
          </p>
        </div>

      </div>

      {/* Complaint Table */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h4 className="text-xl font-bold text-gray-700 mb-4">
          {t.complaints}
        </h4>

        {complaints.length === 0 ? (
          <p className="text-gray-500 text-center py-6">
            No complaints filed yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left font-bold text-gray-700">
                    {t.caseId}
                  </th>
                  <th className="px-4 py-2 text-left font-bold text-gray-700">
                    {t.fileDate}
                  </th>
                  <th className="px-4 py-2 text-left font-bold text-gray-700">
                    {t.type}
                  </th>
                  <th className="px-4 py-2 text-left font-bold text-gray-700">
                    {t.status}
                  </th>
                  <th className="px-4 py-2 text-left font-bold text-gray-700">
                    {t.action}
                  </th>
                </tr>
              </thead>

              <tbody>
                {complaints.map((complaint) => (
                  <tr
                    key={complaint.id}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="px-4 py-3 font-semibold text-purple-700">
                      {complaint.id}
                    </td>

                    <td className="px-4 py-3 text-sm">
                      {complaint.date}
                    </td>

                    <td className="px-4 py-3 text-sm">
                      {complaint.type}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-1 rounded text-xs font-bold ${
                          complaint.status === "verified"
                            ? "bg-green-100 text-green-700"
                            : complaint.status === "rejected"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {complaint.status === "verified"
                          ? t.verified
                          : complaint.status === "rejected"
                          ? "Rejected"
                          : t.pending}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <button
                        onClick={() => alert(`Viewing ${complaint.id}`)}
                        className="text-purple-600 font-bold hover:text-purple-800"
                      >
                        {t.view}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
