import { useApp } from "../context/AppContext";

const TenantSwitcher = () => {
  const { currentTenant } = useApp();

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-gray-700">
        Organization:
      </span>

      <span className="px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-md text-sm font-medium text-blue-800">
        {currentTenant}
      </span>
    </div>
  );
};

export default TenantSwitcher;
