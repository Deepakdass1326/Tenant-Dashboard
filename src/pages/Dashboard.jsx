import { useApp } from "../context/AppContext";

const Dashboard = () => {
  const { currentTenant, currentRole, tenantData } = useApp();
  const { leads, callLogs } = tenantData;

  const totalLeads = leads.length;
  const newLeads = leads.filter((l) => l.status === "New").length;
  const convertedLeads = leads.filter(
    (l) => l.status === "Converted"
  ).length;
  const totalCalls = callLogs.length;

  const recentLeads = leads.slice(0, 5);
  const recentCalls = callLogs.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Welcome to {currentTenant} as {currentRole}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatBox label="Total Leads" value={totalLeads} icon="👥" color="bg-blue-500" />
        <StatBox label="New Leads" value={newLeads} icon="🆕" color="bg-yellow-500" />
        <StatBox label="Converted Leads" value={convertedLeads} icon="✅" color="bg-green-500" />
        <StatBox label="Total Calls" value={totalCalls} icon="📞" color="bg-purple-500" />
      </div>

      {/* Recent Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Leads */}
        <div className="bg-white rounded-lg shadow border">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold">Recent Leads</h2>
          </div>
          <div className="p-4">
            {recentLeads.length === 0 ? (
              <p className="text-center text-gray-500">No leads yet</p>
            ) : (
              <ul className="space-y-3">
                {recentLeads.map((lead) => (
                  <li key={lead.id} className="flex justify-between">
                    <div>
                      <p className="font-medium">{lead.name}</p>
                      <p className="text-sm text-gray-500">{lead.phone}</p>
                    </div>
                    <StatusBadge status={lead.status} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Recent Calls */}
        <div className="bg-white rounded-lg shadow border">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold">Recent Calls</h2>
          </div>
          <div className="p-4">
            {recentCalls.length === 0 ? (
              <p className="text-center text-gray-500">No calls yet</p>
            ) : (
              <ul className="space-y-3">
                {recentCalls.map((call) => (
                  <li key={call.id} className="flex justify-between">
                    <div>
                      <p className="font-medium">{call.leadName}</p>
                      <p className="text-sm text-gray-500">{call.dateTime}</p>
                    </div>
                    <CallBadge outcome={call.outcome} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* Small helper components */

const StatBox = ({ label, value, icon, color }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6 border">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-gray-600">{label}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
        <div className={`${color} text-2xl p-3 rounded-full`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

const StatusBadge = ({ status }) => {
  const color =
    status === "New"
      ? "bg-yellow-100 text-yellow-800"
      : status === "Contacted"
      ? "bg-blue-100 text-blue-800"
      : "bg-green-100 text-green-800";

  return (
    <span
  className={`inline-flex items-center justify-center w-24 px-2 py-1 rounded-full text-xs font-semibold ${color}`}
>

      {status}
    </span>
  );
};

const CallBadge = ({ outcome }) => {
  const color =
    outcome === "Answered"
      ? "bg-green-100 text-green-800"
      : outcome === "Missed"
      ? "bg-red-100 text-red-800"
      : "bg-orange-100 text-orange-800";

  return (
    <span className={`inline-flex items-center justify-center w-24 px-2 py-1 rounded-full text-xs font-semibold ${color}`}>
      {outcome}
    </span>
  );
};

export default Dashboard;
