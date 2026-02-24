import { Send, Upload, CheckCircle } from "lucide-react";

const ComplaintPage = ({
  t,
  formData,
  setFormData,
  handleComplaintSubmit,
  caseId
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-gray-100 py-12 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-3xl font-bold text-purple-700 mb-6">
          {t.registerComplaintForm}
        </h2>

        {caseId && (
          <div className="mb-6 p-4 bg-green-50 border-2 border-green-500 rounded-lg flex items-center gap-2">
            <CheckCircle className="text-green-600" size={24} />
            <span className="text-green-800 font-semibold">
              {t.caseId} <span className="font-bold">{caseId}</span>
            </span>
          </div>
        )}

        <form onSubmit={handleComplaintSubmit} className="space-y-4">
          {/* Type of Violence */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t.typeOfViolence}
            </label>

            <select
              value={formData.incidentType}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  incidentType: e.target.value
                })
              }
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-700"
            >
              <option value="">{t.selectType}</option>
              <option value="physical">{t.physicalViolence}</option>
              <option value="emotional">{t.emotionalAbuse}</option>
              <option value="sexual">{t.sexualAbuse}</option>
              <option value="financial">{t.financialAbuse}</option>
              <option value="verbal">{t.verbalAbuse}</option>
              <option value="other">{t.other}</option>
            </select>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t.incidentDate}
              </label>

              <input
                type="date"
                value={formData.incidentDate}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    incidentDate: e.target.value
                  })
                }
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-700"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t.incidentTime}
              </label>

              <input
                type="time"
                value={formData.incidentTime}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    incidentTime: e.target.value
                  })
                }
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-700"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t.description}
            </label>

            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  description: e.target.value
                })
              }
              placeholder={t.describeIncident}
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-700 min-h-24"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t.incidentLocation}
            </label>

            <input
              type="text"
              value={formData.incidentLocation}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  incidentLocation: e.target.value
                })
              }
              placeholder={t.addressPlaceholder}
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-700"
            />
          </div>

          {/* Upload Video */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <Upload size={18} /> {t.uploadVideo}
            </label>

            <input
              type="file"
              accept="video/*"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  videoFile: e.target.files?.[0] || null
                })
              }
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg"
            />

            <p className="text-xs text-gray-500 mt-1">
              {t.maxFile}
            </p>
          </div>

          {/* Consent */}
          <div className="flex items-center gap-2 p-3 bg-yellow-50 border-2 border-yellow-200 rounded-lg">
            <input type="checkbox" required className="w-4 h-4" />
            <label className="text-sm text-yellow-800">
              {t.consent}
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-700 to-purple-900 text-white font-bold py-3 rounded-lg hover:shadow-lg transition flex items-center justify-center gap-2"
          >
            <Send size={20} /> {t.submitComplaint}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ComplaintPage;
