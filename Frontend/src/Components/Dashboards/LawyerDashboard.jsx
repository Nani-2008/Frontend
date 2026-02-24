const LawyerDashboard = ({
  t,
  complaints
}) => {

  const verifiedCases = complaints.filter(
    (c) => c.status === "verified"
  );

  return (
    <div>
      <h3 className="text-2xl font-bold text-purple-700 mb-6">
        {t.lawyerDashboard}
      </h3>

      {verifiedCases.length === 0 ? (
        <div className="bg-white p-8 rounded-xl shadow-md text-center text-gray-500">
          No verified cases available.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {verifiedCases.map((complaint) => (
            <div
              key={complaint.id}
              className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500"
            >
              <h4 className="font-bold text-purple-700 mb-2">
                {complaint.id}
              </h4>

              <p className="text-sm text-gray-600 mb-2">
                <strong>{t.type}:</strong> {complaint.type}
              </p>

              <p className="text-sm text-gray-700 mb-4">
                {complaint.description}
              </p>

              <button
                onClick={() => alert(`Viewing ${complaint.id}`)}
                className="px-4 py-2 bg-blue-600 text-white rounded font-bold hover:bg-blue-700"
              >
                {t.view}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LawyerDashboard;
