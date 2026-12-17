import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { CmsProvider } from './context/CmsContext';
import { AgeGate } from './components/AgeGate';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { BrandsPage } from './pages/BrandsPage';
import { AboutQualityPage } from './pages/AboutQualityPage';
import { BranchesPage } from './pages/BranchesPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { AdminCmsPage } from './pages/AdminCmsPage';

function AppRoutes() {
  const { pathname } = useLocation();
  const [ageVerified, setAgeVerified] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem('ogs_age_verified') === 'true';
    } catch {
      return false;
    }
  });

  const handleVerified = () => {
    try {
      window.sessionStorage.setItem('ogs_age_verified', 'true');
    } catch {
      // ignore storage errors
    }
    setAgeVerified(true);
  };

  const isAdminRoute = pathname.startsWith('/admin');

  return (
    <>
      {!ageVerified && !isAdminRoute && <AgeGate onVerified={handleVerified} />}
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<BrandsPage />} />
          <Route path="/brands" element={<Navigate to="/products" replace />} />
          <Route path="/about" element={<AboutQualityPage />} />
          <Route path="/branches" element={<BranchesPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminCmsPage />} />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </>
  );
}

export function App() {
  return (
    <CmsProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </CmsProvider>
  );
}

export default App;
