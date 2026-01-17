import { useApp } from "../context/AppContext";
import { LEAD_STATUSES } from "../data/mockData";

const LeadsTable = () => {
  const {
    filteredLeads,
    currentRole,
    updateLeadStatus,
    leadsFilter,
    setLeadsFilter,
  } = useApp();

  const isAdmin = currentRole === "Admin";

  const handleStatusChange = (id, status) => {
    if (isAdmin) {
      updateLeadStatus(id, status);
    }
  };

  const getStatusColor = (status) => {
    if (status === "New") {
      return "bg-yellow-100 text-yellow-800";
    }
    if (status === "Contacted") {
      return "bg-blue-100 text-blue-800";
    }
    if (status === "Converted") {
      return "bg-green-100 text-green-800";
    }
    return "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-4">
      {/* Filter */}
      <div className="flex items-center gap-4">
        <label className="text-sm font-medium text-gray-700">
          Filter by Status:
        </label>

        <select
          value={leadsFilter}
          onChange={(e) => setLeadsFilter(e.target.value)}
          className="px-3 py-2 border rounded-md text-sm"
        >
          <option value="All">All</option>
          {LEAD_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <span className="text-sm text-gray-500">
          Showing {filteredLeads.length} lead
          {filteredLeads.length !== 1 ? "s" : ""}
        </span>
      </div>

      {filteredLeads.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border">
          <p className="text-gray-500">No leads found</p>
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
                  Phone Number
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {lead.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {lead.phone}
                  </td>
                  <td className="px-6 py-4">
                    {isAdmin ? (
                      <select
                        value={lead.status}
                        onChange={(e) =>
                          handleStatusChange(lead.id, e.target.value)
                        }
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                          lead.status,
                        )}`}
                      >
                        {LEAD_STATUSES.map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span
                        className={`inline-flex items-center justify-center w-24 px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                          lead.status,
                        )}`}
                      >
                        {lead.status}
                      </span>
                    )}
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

export default LeadsTable;
