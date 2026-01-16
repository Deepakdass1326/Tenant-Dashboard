import LeadsTable from "../components/LeadsTable";
import { useApp } from "../context/AppContext";

const Leads = () => {
  const { currentTenant } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Leads
        </h1>

        <p className="text-gray-600 mt-1">
          Manage leads for {currentTenant}
        </p>
      </div>

      <LeadsTable />
    </div>
  );
};

export default Leads;
