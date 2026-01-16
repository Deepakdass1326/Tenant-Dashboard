import { useState } from "react";
import { useApp } from "../context/AppContext";
import { Link } from "react-router-dom";

const Settings = () => {
  const { currentTenant, currentRole } = useApp();

  const [contactEmail, setContactEmail] = useState(
    currentTenant === "Organization A"
      ? "contact@orga.com"
      : "contact@orgb.com"
  );

  const [emailNotifications, setEmailNotifications] = useState(true);
  const [newLeadAlerts, setNewLeadAlerts] = useState(true);
  const [missedCallAlerts, setMissedCallAlerts] = useState(true);

  const [twoFactorAuth, setTwoFactorAuth] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState("30");

  const adminUsers = currentTenant === "Organization A" ? 2 : 3;
  const agents = currentTenant === "Organization A" ? 5 : 4;

  const handleSave = (e) => {
    e.preventDefault();
    alert("Settings saved successfully!");
  };

  const roleColor =
    currentRole === "Admin"
      ? "bg-purple-100 text-purple-800 border-purple-300"
      : "bg-blue-100 text-blue-800 border-blue-300";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-gray-600">
          Manage {currentTenant} settings
        </p>
      </div>

     
      <div className="bg-white border rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="font-semibold">Organization</h2>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-4">
          <div>
            <label className="text-sm font-medium">Organization Name</label>
            <input
              value={currentTenant}
              disabled
              className="w-full px-4 py-2 border rounded mt-1"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Contact Email</label>
            <input
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded mt-1"
            />
          </div>

          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Save Changes
          </button>
        </form>
      </div>

      
      <div className="bg-white border rounded-lg shadow p-6 space-y-4">
        <h2 className="font-semibold">Notifications</h2>

        <Checkbox
          label="Email Notifications"
          checked={emailNotifications}
          onChange={setEmailNotifications}
        />
        <Checkbox
          label="New Lead Alerts"
          checked={newLeadAlerts}
          onChange={setNewLeadAlerts}
        />
        <Checkbox
          label="Missed Call Alerts"
          checked={missedCallAlerts}
          onChange={setMissedCallAlerts}
        />
      </div>

      
      <div className="bg-white border rounded-lg shadow p-6 space-y-4">
        <h2 className="font-semibold">Security</h2>

        <Checkbox
          label="Two Factor Authentication"
          checked={twoFactorAuth}
          onChange={setTwoFactorAuth}
        />

        <div>
          <label className="text-sm font-medium">Session Timeout</label>
          <select
            value={sessionTimeout}
            onChange={(e) => setSessionTimeout(e.target.value)}
            className="block mt-1 px-4 py-2 border rounded"
          >
            <option value="15">15 minutes</option>
            <option value="30">30 minutes</option>
            <option value="60">1 hour</option>
            <option value="120">2 hours</option>
          </select>
        </div>
      </div>

      
      <div className="bg-white border rounded-lg shadow p-6 space-y-4">
        <h2 className="font-semibold">Team</h2>

        <p>Admins: {adminUsers}</p>
        <p>Agents: {agents}</p>
      </div>

      
      <div className="bg-white border rounded-lg shadow p-6 space-y-4">
        <h2 className="font-semibold">Account Information</h2>

        <p>
          <strong>Organization:</strong> {currentTenant}
        </p>

        <div>
          <strong>Role:</strong>{" "}
          <span className={`px-3 py-1 rounded-full border text-xs ${roleColor}`}>
            {currentRole}
          </span>
        </div>

        <p className="text-xs text-gray-500">
          Change role from{" "}
          <Link to="/" className="text-blue-600 underline">
            Home page
          </Link>
        </p>
      </div>
    </div>
  );
};

const Checkbox = ({ label, checked, onChange }) => {
  return (
    <label className="flex items-center gap-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span className="text-sm">{label}</span>
    </label>
  );
};

export default Settings;
