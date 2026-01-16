import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { AVAILABLE_TENANTS, AVAILABLE_ROLES } from "../data/mockData";

const Home = () => {
  const { currentTenant, currentRole, switchTenant, switchRole } = useApp();
  const navigate = useNavigate();

  const [organization, setOrganization] = useState(
    currentTenant || AVAILABLE_TENANTS[0]
  );
  const [role, setRole] = useState(
    currentRole || AVAILABLE_ROLES[0]
  );

  useEffect(() => {
    if (currentTenant) {
      setOrganization(currentTenant);
    }
    if (currentRole) {
      setRole(currentRole);
    }
  }, [currentTenant, currentRole]);

  const handleSubmit = (e) => {
    e.preventDefault();
    switchTenant(organization);
    switchRole(role);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50 p-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-2">
          Sales Dashboard
        </h1>
        <p className="text-center text-gray-600 mb-6">
          Multi-Tenant SaaS Platform
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Organization */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Select Organization
            </label>
            <select
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg"
            >
              {AVAILABLE_TENANTS.map((org) => (
                <option key={org} value={org}>
                  {org}
                </option>
              ))}
            </select>
          </div>

          {/* Role */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Select Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-3 border rounded-lg"
            >
              {AVAILABLE_ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>

            <p className="text-xs text-gray-500 mt-2">
              {role === "Admin"
                ? "Admin can edit leads and access settings"
                : "Agent has view-only access"}
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Continue to Dashboard
          </button>
        </form>

        <p className="text-xs text-gray-500 text-center mt-6">
          This page works like a mock login screen for selecting
          organization and role.
        </p>
      </div>
    </div>
  );
};

export default Home;
