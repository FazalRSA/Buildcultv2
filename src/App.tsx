import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import {
  AboutPage,
  CalculatorsPage,
  CaseStudiesPage,
  ContactPage,
  GuaranteePage,
  PricingPage,
  ServiceDetailPage,
  ServicesIndexPage,
} from './components/axiom/Pages';
import { SERVICES } from './content/axiom';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<ServicesIndexPage />} />
      <Route path="/ai-audits" element={<ServiceDetailPage service={SERVICES[0]} />} />
      <Route path="/ai-implementation" element={<ServiceDetailPage service={SERVICES[1]} />} />
      <Route path="/ai-training" element={<ServiceDetailPage service={SERVICES[2]} />} />
      <Route path="/fractional-teams" element={<ServiceDetailPage service={SERVICES[3]} />} />
      <Route path="/calculators" element={<CalculatorsPage />} />
      <Route path="/case-studies" element={<CaseStudiesPage />} />
      <Route path="/guarantee" element={<GuaranteePage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
