import { useState } from "react";

const TrackPage = ({ t, complaints }) => {
  const [searchId, setSearchId] = useState("");
  const [filteredResults, setFilteredResults] = useState([]);

  const handleTrack = () => {
    const results = complaints.filter((c) =>
      c.id.toLowerCase().includes(searchId.toLowerCase())
    );
    setFilteredResults(results);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">

        {/* Search Box */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-purple-700 mb-6">
            {t.trackComplaint}
          </h2>

          <input
            type="text"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            placeholder="CASE-2026-001234"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-700"
          />

          <button
            onClick={handleTrack}
            className="w-full mt-4 bg-purple-700 text-white font-bold py-3 rounded-lg hover:bg-purple-800"
          >
            {t.track}
          </button>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredResults.length === 0 && searchId && (
            <p className="text-gray-600 col-span-full text-center">
              No case found.
            </p>
          )}

          {filteredResults.map((complaint) => (
            <div
              key={complaint.id}
              className="bg-white rounded-xl p-6 shadow-md"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-purple-700 text-lg">
                    {complaint.id}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {complaint.date}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    complaint.status === "verified"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {complaint.status === "verified"
                    ? t.verified
                    : t.pending}
                </span>
              </div>

              <p className="text-sm text-gray-700 mb-2">
                <strong>{t.type}:</strong> {complaint.type}
              </p>

              <p className="text-sm text-gray-600">
                {complaint.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrackPage;
