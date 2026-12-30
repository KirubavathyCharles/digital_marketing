
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/login";
import Dashboard from "./pages/Dashboard";
import CreateCampaign from "./pages/CreateCampaign";
import CampaignList from "./pages/CampaignList";
import LeadEntry from "./pages/LeadEntry";
import LeadManagement from "./pages/LeadManagement";
import ContentManagement from "./pages/ContentManagement";
import CampaignAnalytics from "./pages/CampaignAnalytics";
import Reports from "./pages/Reports";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/create-campaign" element={<CreateCampaign />} />
        <Route path="/campaign-list" element={<CampaignList />} />
        <Route path="/lead-entry" element={<LeadEntry />} />
        <Route path="/lead-management" element={<LeadManagement />} />
        <Route path="/content-management" element={<ContentManagement />} />
        <Route path="/campaign-analytics" element={<CampaignAnalytics />} />
        <Route path="/reports" element={<Reports />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
