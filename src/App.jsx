import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { AppProvider, useApp } from "./context/AppContext";

import Sidebar from "./components/Sidebar";
import TenantSwitcher from "./components/TenantSwitcher";
import RoleBadge from "./components/RoleBadge";
import ProtectedRoute from "./routes/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Leads from "./pages/Leads";
import CallLogs from "./pages/CallLogs";
import Settings from "./pages/Settings";


const Layout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b px-6 py-4">
          <div className="flex gap-6">
            <TenantSwitcher />
            <RoleBadge />
          </div>
        </header>

        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
};


const AppRoutes = () => {
  const { currentTenant, currentRole } = useApp();
  const isLoggedIn = currentTenant && currentRole;

  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/login" element={<Navigate to="/" replace />} />

      <Route
        path="/dashboard"
        element={
          isLoggedIn ? (
            <Layout>
              <Dashboard />
            </Layout>
          ) : (
            <Navigate to="/" replace />
          )
        }
      />

      <Route
        path="/leads"
        element={
          isLoggedIn ? (
            <Layout>
              <Leads />
            </Layout>
          ) : (
            <Navigate to="/" replace />
          )
        }
      />

      <Route
        path="/call-logs"
        element={
          isLoggedIn ? (
            <Layout>
              <CallLogs />
            </Layout>
          ) : (
            <Navigate to="/" replace />
          )
        }
      />

      <Route
        path="/settings"
        element={
          isLoggedIn ? (
            <ProtectedRoute requiredRole="Admin">
              <Layout>
                <Settings />
              </Layout>
            </ProtectedRoute>
          ) : (
            <Navigate to="/" replace />
          )
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};


const App = () => {
  return (
    <Router>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </Router>
  );
};

export default App;
