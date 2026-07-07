import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import { PlatformLayout } from './layouts/PlatformLayout';
import { LoginPage } from './pages/LoginPage';
import { OrganizationsPage } from './pages/OrganizationsPage';
import { ImpersonatePage } from './pages/ImpersonatePage';
import { SubscriptionsPage } from './pages/SubscriptionsPage';
import { PlatformAnalyticsPage } from './pages/PlatformAnalyticsPage';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <div className="appContainer">
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        
        <Route path="/" element={<PlatformLayout />}>
          <Route index element={<Navigate to="/organizations" replace />} />
          <Route path="organizations" element={<OrganizationsPage />} />
          <Route path="impersonate" element={<ImpersonatePage />} />
          <Route path="subscriptions" element={<SubscriptionsPage />} />
          <Route path="analytics" element={<PlatformAnalyticsPage />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
