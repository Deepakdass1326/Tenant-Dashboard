# Tenant Dashboard - Multi-Tenant SaaS Sales Dashboard

A frontend-only SaaS sales dashboard with multi-tenant architecture and role-based access control (RBAC). This application demonstrates clean architecture, component reusability, and scalability patterns.

## 🎯 Features

- **Multi-Tenant Architecture**: Support for multiple organizations (Organization A & Organization B)
- **Role-Based Access Control**: Admin and Agent roles with different permissions
- **Tenant-Specific Data Isolation**: Complete data separation between tenants
- **Reusable Components**: Modular, reusable React components
- **Optimized Performance**: Lazy loading, memoization, and efficient state management
- **Clean UI/UX**: Modern SaaS-style dashboard with responsive design

## 🏗️ Architecture

### Folder Structure

```
src/
 ├─ components/          # Reusable UI components
 │   ├─ TenantSwitcher.jsx
 │   ├─ RoleBadge.jsx
 │   ├─ Sidebar.jsx
 │   ├─ LeadsTable.jsx
 │   └─ CallLogsTable.jsx
 ├─ pages/              # Page components
 │   ├─ Home.jsx        # Authentication screen (organization & role selection)
 │   ├─ Dashboard.jsx
 │   ├─ Leads.jsx
 │   ├─ CallLogs.jsx
 │   └─ Settings.jsx
 ├─ context/            # Global state management
 │   └─ AppContext.jsx
 ├─ data/               # Mock data
 │   └─ mockData.js
 ├─ routes/             # Route protection
 │   └─ ProtectedRoute.jsx
 ├─ App.jsx             # Main app component with routing
 ├─ main.jsx            # Entry point
 └─ index.css           # Global styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Tenant-Dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📋 Functional Requirements

### 1. Authentication (Mocked - Home Page)

- **Home Page** acts as the authentication screen
- User must select:
  - **Organization**: Organization A / Organization B
  - **Role**: Admin / Agent
- After clicking "Continue to Dashboard", selections are saved to global state
- User is redirected to the dashboard
- Selected organization & role are globally accessible via React Context
- **Role switching is NOT available inside the dashboard** - users must return to Home page to change roles
- This keeps the application secure and realistic, following industry practices

### 2. Organization Switching

- Dropdown in top navbar to switch between organizations (tenants)
- Switching organization:
  - Updates Leads data
  - Updates Call Logs data
  - Resets filters if applied
  - Data never mixes between organizations
- **Role remains unchanged** - to change role, user must return to Home page

### 3. Role-Based Access Control (RBAC)

**Note:** Roles are selected on the Home page and cannot be changed from within the dashboard. To change roles, users must return to the Home page.

#### Admin Role
- ✅ View Leads
- ✅ Edit Lead Status
- ✅ View Call Logs
- ✅ Access Settings Page

#### Agent Role
- ✅ View Leads (read-only)
- ✅ View Call Logs
- ❌ Cannot edit lead status
- ❌ No access to settings

### 4. Leads Module

- Display leads in a table with:
  - Lead Name
  - Phone Number
  - Status (New / Contacted / Converted)
- Features:
  - Filter leads by status
  - Tenant-specific data
  - Admin can edit status via dropdown
  - Agent can only view

### 5. Call Logs Module

- Display call history in a table with:
  - Lead Name
  - Date & Time
  - Call Duration
  - Outcome (Answered / Missed / Follow-up)
- Features:
  - Tenant-specific data
  - Read-only for both roles

## 🧠 Core Concepts

### Tenant Handling Logic

The application uses React Context API to manage tenant state globally:

1. **Initial State**: Tenant is loaded from `localStorage` or defaults to "Organization A"
2. **Data Isolation**: Each tenant has separate mock data in `mockData.js`
3. **State Management**: `AppContext` provides `tenantData` that filters data based on `currentTenant`
4. **Switching Logic**: When tenant changes:
   - `switchTenant()` updates the current tenant
   - `tenantData` is recalculated via `useMemo`
   - Filters are reset to "All"
   - Lead updates are cleared

```javascript
// Example from AppContext.jsx
const tenantData = useMemo(() => {
  const baseData = mockData[currentTenant] || { leads: [], callLogs: [] };
  // Apply updates...
  return { ...baseData, leads: updatedLeads };
}, [currentTenant, leadUpdates]);
```

### Role-Based Access Approach

1. **Role Storage**: Current role stored in Context and `localStorage`
2. **Protected Routes**: `ProtectedRoute` component checks role before rendering
3. **UI Restrictions**: Components conditionally render based on role:
   - Settings link only shows for Admin
   - Lead status editing only enabled for Admin
4. **Route Protection**: Settings page redirects non-Admin users

```javascript
// Example from ProtectedRoute.jsx
const ProtectedRoute = ({ children, requiredRole = null }) => {
  const { currentRole } = useApp();
  if (requiredRole && currentRole !== requiredRole) {
    return <Navigate to="/" replace />;
  }
  return children;
};
```

### State Management

- **Context API**: Global state for tenant, role, and data
- **Local State**: Component-specific state (filters, UI state)
- **Memoization**: `useMemo` for expensive computations (filtered leads, tenant data)
- **Persistence**: `localStorage` for tenant and role persistence

### Optimization Strategy

1. **Lazy Loading**: Pages loaded with `React.lazy()` and `Suspense`
   ```javascript
   const Dashboard = lazy(() => import('./pages/Dashboard'));
   ```

2. **Memoization**: 
   - `React.memo()` for table components (`LeadsTable`, `CallLogsTable`)
   - `useMemo()` for computed values (filtered leads, tenant data)

3. **Efficient Re-renders**:
   - Context value memoized to prevent unnecessary re-renders
   - State updates only trigger re-renders when necessary

4. **Code Splitting**: Route-based code splitting via lazy loading

## 🛠️ Tech Stack

- **React.js** (v18.2.0) - UI library
- **React Router** (v6.20.0) - Client-side routing
- **Tailwind CSS** (v3.3.6) - Utility-first CSS framework
- **Vite** (v5.0.8) - Build tool and dev server
- **Context API** - State management

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🎨 UI/UX Features

- Clean SaaS-style dashboard layout
- Sidebar navigation with icons
- Top bar with tenant switcher and role indicator
- Loading states with spinner
- Empty states for no data
- Responsive design (desktop-focused)
- Color-coded status badges
- Hover effects and transitions

## 🔒 Security Considerations

Since this is a frontend-only application with mocked data:
- All authentication is simulated
- No real API calls
- Data stored in memory and localStorage
- For production, implement proper backend authentication and authorization

## 📝 Notes

- All data is mocked and stored in `src/data/mockData.js`
- Tenant and role selections persist in `localStorage`
- Lead status updates are stored in component state (not persisted across page refreshes)
- Settings page is accessible only to Admin users

## 🚧 Future Enhancements

- Backend integration with real API
- Real authentication system
- Data persistence across sessions
- Advanced filtering and search
- Export functionality
- Analytics and reporting
- Real-time updates

## 📄 License

This project is open source and available for educational purposes.

---

**Built with ❤️ using React and Tailwind CSS**
