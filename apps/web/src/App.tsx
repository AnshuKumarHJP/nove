import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import { TenantLayout } from './layouts/TenantLayout';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterOrgPage } from './pages/auth/RegisterOrgPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { UsersPage } from './pages/org-admin/UsersPage';
import { RolesPermissionsPage } from './pages/org-admin/RolesPermissionsPage';
import { ModulesPage } from './pages/org-admin/ModulesPage';
import { SettingsPage } from './pages/org-admin/SettingsPage';
import { DeveloperSettingsPage } from './pages/org-admin/DeveloperSettingsPage';
import { BillingPage } from './pages/org-admin/BillingPage';
import { EntityDesignerPage } from './pages/builder/EntityDesignerPage';
import { FormBuilderPage } from './pages/builder/FormBuilderPage';
import { WorkflowBuilderPage } from './pages/builder/WorkflowBuilderPage';
import { ReportBuilderPage } from './pages/builder/ReportBuilderPage';
import { ApiBuilderPage } from './pages/builder/ApiBuilderPage';
import { NotificationBuilderPage } from './pages/builder/NotificationBuilderPage';
import { AiStudioPage } from './pages/ai-studio/AiStudioPage';
import { AuditLogPage } from './pages/audit/AuditLogPage';
import { DocumentsPage } from './pages/documents/DocumentsPage';
import { IntegrationsPage } from './pages/integrations/IntegrationsPage';
import { DynamicDataGridPage } from './pages/DynamicDataGridPage';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <div className="appContainer">
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterOrgPage />} />
        
        <Route path="/" element={<TenantLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="org-admin">
            <Route path="users" element={<UsersPage />} />
            <Route path="roles" element={<RolesPermissionsPage />} />
            <Route path="modules" element={<ModulesPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="developer" element={<DeveloperSettingsPage />} />
            <Route path="billing" element={<BillingPage />} />
          </Route>
          <Route path="builder">
            <Route path="entities" element={<EntityDesignerPage />} />
            <Route path="forms" element={<FormBuilderPage />} />
            <Route path="apis" element={<ApiBuilderPage />} />
            <Route path="workflows" element={<WorkflowBuilderPage />} />
            <Route path="reports" element={<ReportBuilderPage />} />
            <Route path="notifications" element={<NotificationBuilderPage />} />
          </Route>
          <Route path="ai-studio" element={<AiStudioPage />} />
          <Route path="documents" element={<DocumentsPage />} />
          <Route path="integrations" element={<IntegrationsPage />} />
          <Route path="audit-logs" element={<AuditLogPage />} />
          <Route path="m/:entityName" element={<DynamicDataGridPage />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
