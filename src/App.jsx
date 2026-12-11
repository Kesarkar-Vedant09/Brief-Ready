import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { BriefProvider } from './context/BriefContext';
import LandingPage from './pages/LandingPage';
import GetStartedPage from './pages/GetStartedPage';
import AuthPage from './pages/AuthPage';
import PartnerRegistrationPage from './pages/PartnerRegistrationPage';
import FreelancerDashboard from './pages/FreelancerDashboard';
import ClientDashboard from './pages/ClientDashboard';

export default function App() {
  return (
    <BriefProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/get-started" element={<GetStartedPage />} />
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/register" element={<AuthPage mode="register" />} />
          <Route path="/partner-registration" element={<PartnerRegistrationPage />} />
          <Route path="/freelancer/dashboard" element={<FreelancerDashboard />} />
          <Route path="/client/dashboard" element={<ClientDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </BriefProvider>
  );
}
