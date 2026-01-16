import { createContext, useContext, useState, useEffect } from "react";
import { mockData } from "../data/mockData";

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [currentTenant, setCurrentTenant] = useState(
    localStorage.getItem("currentTenant")
  );

  const [currentRole, setCurrentRole] = useState(
    localStorage.getItem("currentRole")
  );

  const [leadUpdates, setLeadUpdates] = useState({});
  const [leadsFilter, setLeadsFilter] = useState("All");

  const getTenantData = () => {
    if (!currentTenant) {
      return { leads: [], callLogs: [] };
    }

    const data = mockData[currentTenant] || {
      leads: [],
      callLogs: [],
    };

    const updatedLeads = data.leads.map((lead) => {
      if (leadUpdates[lead.id]) {
        return { ...lead, status: leadUpdates[lead.id] };
      }
      return lead;
    });

    return {
      ...data,
      leads: updatedLeads,
    };
  };

  const tenantData = getTenantData();

  const filteredLeads =
    leadsFilter === "All"
      ? tenantData.leads
      : tenantData.leads.filter(
          (lead) => lead.status === leadsFilter
        );

  const switchTenant = (tenant) => {
    setCurrentTenant(tenant);
    setLeadsFilter("All");
    setLeadUpdates({});
    localStorage.setItem("currentTenant", tenant);
  };

  const switchRole = (role) => {
    setCurrentRole(role);
    localStorage.setItem("currentRole", role);
  };

  const updateLeadStatus = (leadId, status) => {
    setLeadUpdates((prev) => ({
      ...prev,
      [leadId]: status,
    }));
  };

  const logout = () => {
    setCurrentTenant(null);
    setCurrentRole(null);
    setLeadsFilter("All");
    setLeadUpdates({});
    localStorage.removeItem("currentTenant");
    localStorage.removeItem("currentRole");
  };

  useEffect(() => {
    if (currentTenant) {
      localStorage.setItem("currentTenant", currentTenant);
    }
  }, [currentTenant]);

  useEffect(() => {
    if (currentRole) {
      localStorage.setItem("currentRole", currentRole);
    }
  }, [currentRole]);

  return (
    <AppContext.Provider
      value={{
        currentTenant,
        currentRole,
        tenantData,
        filteredLeads,
        leadsFilter,
        switchTenant,
        switchRole,
        setLeadsFilter,
        updateLeadStatus,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
