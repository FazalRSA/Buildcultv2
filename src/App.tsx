import { createElement } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { PILLARS, pillarPath } from './content/pillars';
import AboutPage from './pages/AboutPage';
import AuditPage from './pages/AuditPage';
import CalculatorsPage from './pages/CalculatorsPage';
import ClientLoginPage from './pages/ClientLoginPage';
import ContactPage from './pages/ContactPage';
import DeploymentsPage from './pages/DeploymentsPage';
import GuaranteePage from './pages/GuaranteePage';
import HomePage from './pages/HomePage';
import MethodologyPage from './pages/MethodologyPage';
import PricingPage from './pages/PricingPage';
import ResourcesPage from './pages/ResourcesPage';
import ServicePage from './pages/ServicePage';
import ServicesIndexPage from './pages/ServicesIndexPage';
import ScrollManager from './components/ScrollManager';

/** Addresses from the earlier site, and where each one lives now. */
export const REDIRECTS: Record<string, string> = {
  '/automations-and-ai': pillarPath('revops-gtm-automation'),
  '/training': pillarPath('ai-tech-training'),
  '/talent-sourcing': pillarPath('ai-recruiting-change-management'),
  '/systems': pillarPath('ai-product-development'),
  '/case-studies': '/deployments',
};

/**
 * One service page per slug. Keyed by slug, so nothing one service page holds in state carries over
 * to the next. An unknown slug shows the homepage, like any other unknown address.
 */
function ServiceRoute() {
  const { slug } = useParams();
  const pillar = PILLARS.find((item) => item.slug === slug);
  return pillar ? createElement(ServicePage, { key: pillar.slug, pillar }) : <HomePage />;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/services" element={<ServicesIndexPage />} />
      <Route path="/services/:slug" element={<ServiceRoute />} />
      <Route path="/methodology" element={<MethodologyPage />} />
      <Route path="/audit" element={<AuditPage />} />
      <Route path="/resources" element={<ResourcesPage />} />
      <Route path="/deployments" element={<DeploymentsPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/client-login" element={<ClientLoginPage />} />
      <Route path="/calculators" element={<CalculatorsPage />} />
      <Route path="/guarantee" element={<GuaranteePage />} />
      <Route path="/pricing" element={<PricingPage />} />
      {Object.entries(REDIRECTS).map(([from, to]) =>
        // createElement, because this project has no React type package and JSX rejects `key` on components.
        createElement(Route, { key: from, path: from, element: <Navigate to={to} replace /> }),
      )}
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <AppRoutes />
    </BrowserRouter>
  );
}
