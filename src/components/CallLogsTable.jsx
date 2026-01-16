import { useApp } from "../context/AppContext";

const CallLogsTable = () => {
  const { tenantData } = useApp();
  const callLogs = tenantData.callLogs;

  const getOutcomeColor = (outcome) => {
    if (outcome === "Answered") {
      return "bg-green-100 text-green-800";
    }
    if (outcome === "Missed") {
      return "bg-red-100 text-red-800";
    }
    if (outcome === "Follow-up") {
      return "bg-orange-100 text-orange-800";
    }
    return "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-700">
        Call History ({callLogs.length} calls)
      </h2>

      {callLogs.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border">
          <p className="text-gray-500">No call logs found</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow border overflow-hidden">
          <table className="w-full border-collapse">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">
                  Lead Name
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">
                  Date & Time
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">
                  Duration
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">
                  Outcome
                </th>
              </tr>
            </thead>

            <tbody>
              {callLogs.map((log) => (
                <tr key={log.id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {log.leadName}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {log.dateTime}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {log.duration}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getOutcomeColor(
                        log.outcome
                      )}`}
                    >
                      {log.outcome}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CallLogsTable;
