import AdminDashboard from "../Dashboards/AdminDashboard";
import PoliceDashboard from "../Dashboards/PoliceDashboard";
import LawyerDashboard from "../Dashboards/LawyerDashboard";
import CounsellorDashboard from "../Dashboards/CounsellorDashboard";
import UserDashboard from "../Dashboards/UserDashboard";

const DashboardPage = ({
  t,
  userRole,
  complaints,
  setComplaints
}) => {

  const dashboardMap = {
    admin: (
      <AdminDashboard
        t={t}
        complaints={complaints}
      />
    ),

    police: (
      <PoliceDashboard
        t={t}
        complaints={complaints}
        setComplaints={setComplaints}
      />
    ),

    lawyer: (
      <LawyerDashboard
        t={t}
        complaints={complaints}
      />
    ),

    counsellor: (
      <CounsellorDashboard
        t={t}
        complaints={complaints}
      />
    ),

    user: (
      <UserDashboard
        t={t}
        complaints={complaints}
      />
    )
  };

  const roleComponent =
    dashboardMap[userRole] || dashboardMap["user"];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-purple-700 mb-8">
          {t.dashboard}
        </h1>

        {roleComponent}
      </div>
    </div>
  );
};

export default DashboardPage;
