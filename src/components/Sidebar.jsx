import { Link, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentRole, logout } = useApp();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: "📊" },
    { path: "/leads", label: "Leads", icon: "👥" },
    { path: "/call-logs", label: "Call Logs", icon: "📞" },
  ];

  if (currentRole === "Admin") {
    navItems.push({
      path: "/settings",
      label: "Settings",
      icon: "⚙️",
    });
  }

  const isActive = (path) => {
    if (path === "/dashboard") {
      return location.pathname === "/dashboard";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen flex flex-col">
     
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-xl font-bold">Dashboard</h1>
        <p className="text-sm text-gray-400">Multi-Tenant</p>
      </div>

     
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg ${
                  isActive(item.path)
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <span>{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      
      <div className="p-4 border-t border-gray-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-gray-300 hover:bg-gray-800 hover:text-white"
        >
          <span>🏠</span>
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
