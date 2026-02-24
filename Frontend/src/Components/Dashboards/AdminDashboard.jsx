const AdminDashboard = ({ t, complaints }) => {
  const totalCases = complaints.length;
  const verifiedCases = complaints.filter(
    (c) => c.status === "verified"
  ).length;

  const pendingCases = complaints.filter(
    (c) => c.status === "pending"
  ).length;

  const managedUsers = 1245; // Later replace with real data

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">

      {/* Managed Users */}
      <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-purple-700">
        <h4 className="text-gray-600 font-semibold mb-2">
          {t.managedUsers}
        </h4>
        <p className="text-3xl font-bold text-purple-700">
          {managedUsers}
        </p>
      </div>

      {/* Total Cases */}
      <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500">
        <h4 className="text-gray-600 font-semibold mb-2">
          Total Cases
        </h4>
        <p className="text-3xl font-bold text-blue-600">
          {totalCases}
        </p>
      </div>

      {/* Verified */}
      <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500">
        <h4 className="text-gray-600 font-semibold mb-2">
          {t.verified}
        </h4>
        <p className="text-3xl font-bold text-green-600">
          {verifiedCases}
        </p>
      </div>

      {/* Pending */}
      <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-yellow-500">
        <h4 className="text-gray-600 font-semibold mb-2">
          {t.pending}
        </h4>
        <p className="text-3xl font-bold text-yellow-600">
          {pendingCases}
        </p>
      </div>

    </div>
  );
};

export default AdminDashboard;
