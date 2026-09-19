import { lazy, Suspense, useEffect } from "react";
import { Navigate, Routes, Route, useLocation } from "react-router-dom";
import { initGA, trackPageView } from "./utils/analytics";

import Layout from "./components/layout/Layout";

const HomePage = lazy(() => import("./pages/HomePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const ProcessPage = lazy(() => import("./pages/ProcessPage"));
const TeamPage = lazy(() => import("./pages/TeamPage"));
const LeaderPage = lazy(() => import("./pages/LeaderPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const ServiceDetailPage = lazy(() => import("./pages/ServiceDetailPage"));
const CaseStudiesPage = lazy(() => import("./pages/CaseStudiesPage"));

function AnalyticsTracker() {
  const location = useLocation();

  useEffect(() => {
    trackPageView(
      location.pathname + location.search
    );
  }, [location]);

  return null;
}

const App = () => {
  useEffect(() => {
    initGA();
  }, []);

  return (
    <>
      <AnalyticsTracker />
      <Suspense fallback={<div className="grid min-h-[60vh] place-items-center text-sm text-muted-foreground">Loading TechVers...</div>}>
        <Routes>
          <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/work" element={<ProjectsPage />} />
          <Route path="/case-studies" element={<CaseStudiesPage />} />
          <Route path="/process" element={<ProcessPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/leader" element={<LeaderPage />} />
          <Route path="/locations" element={<Navigate to="/leader" replace />} />
          <Route path="/contact" element={<ContactPage />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
};

export default App;