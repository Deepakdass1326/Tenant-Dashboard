import { useApp } from "../context/AppContext";

const RoleBadge = () => {
  const { currentRole } = useApp();

  const getRoleColor = (role) => {
    if (role === "Admin") {
      return "bg-purple-100 text-purple-800 border-purple-300";
    }
    if (role === "Agent") {
      return "bg-blue-100 text-blue-800 border-blue-300";
    }
    return "bg-gray-100 text-gray-800 border-gray-300";
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-gray-700">Role:</span>

      <span
        className={`px-3 py-1 rounded-full text-xs font-semibold border ${getRoleColor(
          currentRole
        )}`}
      >
        {currentRole}
      </span>
    </div>
  );
};

export default RoleBadge;
