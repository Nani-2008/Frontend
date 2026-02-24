const CounsellorDashboard = ({
  t,
  complaints
}) => {

  const assignedCases = complaints.filter(
    (c) => c.status === "verified"
  );

  return (
    <div>
      <h3 className="text-2xl font-bold text-purple-700 mb-6">
        {t.counsellorDashboard}
      </h3>

      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h4 className="text-xl font-bold text-gray-700 mb-4">
          {t.assignedCases}
        </h4>

        {assignedCases.length === 0 ? (
          <p className="text-gray-500 text-center py-6">
            No assigned cases available.
          </p>
        ) : (
          <div className="space-y-3">
            {assignedCases.map((complaint) => (
              <div
                key={complaint.id}
                className="p-4 border-2 border-gray-200 rounded-lg hover:border-purple-500 transition"
              >
                <p className="font-bold text-purple-700">
                  {complaint.id}
                </p>

                <p className="text-sm text-gray-600">
                  <strong>{t.type}:</strong> {complaint.type}
                </p>

                <button
                  onClick={() => alert(`Supporting ${complaint.id}`)}
                  className="mt-2 px-4 py-2 bg-purple-600 text-white rounded font-bold text-sm hover:bg-purple-700"
                >
                  {t.supportCases}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CounsellorDashboard;
