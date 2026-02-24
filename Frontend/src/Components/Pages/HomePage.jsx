import { AlertCircle } from "lucide-react";

const HomePage = ({ t, setCurrentPage }) => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-700 to-purple-900 text-white mt-4 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            {t.heroTitle}
          </h1>

          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t.heroSubtitle}
          </h2>

          <p className="text-xl md:text-2xl mb-8 opacity-90">
            {t.heroText}
          </p>

          {/* Action Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              { icon: "📝", title: t.registerComplaint, desc: t.fileReport, action: "login" },
              { icon: "⚖️", title: t.legalSupport, desc: t.connectLawyers, action: "legal" },
              { icon: "💬", title: t.counselling, desc: t.talkCounsellors, action: "counsel" },
              { icon: "🔍", title: t.trackComplaint, desc: t.checkStatus, action: "track" }
            ].map((card, idx) => (
              <div
                key={idx}
                onClick={() => setCurrentPage(card.action)}
                className="bg-white text-gray-800 p-6 rounded-xl hover:shadow-lg transform hover:-translate-y-1 transition cursor-pointer"
              >
                <div className="text-4xl mb-3">{card.icon}</div>

                <h3 className="text-lg font-bold text-purple-700 mb-2">
                  {card.title}
                </h3>

                <p className="text-sm text-gray-600">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-purple-700 mb-12">
            {t.features}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: "🔒", title: t.secure, desc: t.secureDesc },
              { icon: "📱", title: t.easyToUse, desc: t.easyDesc },
              { icon: "🌍", title: t.multiLang, desc: t.multiLangDesc },
              { icon: "⚡", title: t.quickResponse, desc: t.quickDesc },
              { icon: "👥", title: t.genderNeutral, desc: t.genderDesc },
              { icon: "📹", title: t.videoEvidence, desc: t.videoDesc }
            ].map((feat, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl border-l-4 border-purple-700 shadow-sm hover:shadow-md transition"
              >
                <div className="text-3xl mb-3">{feat.icon}</div>

                <h3 className="text-xl font-bold text-purple-700 mb-2">
                  {feat.title}
                </h3>

                <p className="text-gray-600">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* False Reporting Warning */}
      <section className="bg-yellow-50 py-12 px-4 border-l-4 border-yellow-500">
        <div className="max-w-4xl mx-auto">
          <div className="flex gap-4">
            <AlertCircle
              className="text-yellow-700 flex-shrink-0"
              size={32}
            />

            <div>
              <h3 className="text-2xl font-bold text-yellow-800 mb-3">
                ⚠️ {t.falseReportingTitle}
              </h3>

              <p className="text-yellow-700 mb-3">
                {t.falseReportingText}
              </p>

              <ul className="list-disc list-inside text-yellow-700 space-y-1 mb-3">
                <li>{t.falseConseq1}</li>
                <li>{t.falseConseq2}</li>
                <li>{t.falseConseq3}</li>
                <li>{t.falseConseq4}</li>
                <li>{t.falseConseq5}</li>
              </ul>

              <p className="font-bold text-yellow-800">
                {t.falseReportingEnd}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
