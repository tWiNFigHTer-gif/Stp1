import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import PortalLayout from './components/PortalLayout';
import JeepDashboard from './pages/JeepDashboard';
import StaysDashboard from './pages/StaysDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PortalLayout />}>
          {/* Default path redirects to /jeep */}
          <Route index element={<Navigate to="/jeep" replace />} />
          <Route path="jeep" element={<JeepDashboard />} />
          <Route path="stays" element={<StaysDashboard />} />
          {/* Fallback redirect */}
          <Route path="*" element={<Navigate to="/jeep" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}


export default App;
