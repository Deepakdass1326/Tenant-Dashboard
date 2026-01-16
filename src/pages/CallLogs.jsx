import CallLogsTable from "../components/CallLogsTable";
import { useApp } from "../context/AppContext";

const CallLogs = () => {
  const { currentTenant } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Call Logs
        </h1>

        <p className="text-gray-600 mt-1">
          View call history for {currentTenant}
        </p>
      </div>

      <CallLogsTable />
    </div>
  );
};

export default CallLogs;
