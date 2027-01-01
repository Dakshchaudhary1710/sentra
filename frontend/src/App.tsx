import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";

import Overview from "./pages/Dashboard/Dashboard"
import Monitors from "./pages/Monitors/Monitors";
import Incidents from "./pages/Incidents/Incidents";
import Analytics from "./pages/Analytics/Analytics";
import StatusPages from "./pages/StatusPages/StatusPages";
import Settings from "./pages/Settings/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Overview />} />
          <Route path="/monitors" element={<Monitors />} />
          <Route path="/incidents" element={<Incidents />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/Status-Pages" element={<StatusPages />}  />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;