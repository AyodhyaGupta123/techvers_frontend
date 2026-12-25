import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Navigate, Routes, Route, useLocation } from "react-router-dom";
import { initGA, trackPageView } from "./utils/analytics";

import Layout from "./components/layout/Layout";
import Preloader from "./components/layout/Preloader";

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

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

const App = () => {
  const [isPreloading, setIsPreloading] = useState(true);
  const [isPreloaderExiting, setIsPreloaderExiting] = useState(false);
  const mountedAt = useRef(Date.now());

  useEffect(() => {
    initGA();
  }, []);

  const finishPreloading = useCallback(() => {
    const remainingTime = Math.max(0, 900 - (Date.now() - mountedAt.current));
    window.setTimeout(() => setIsPreloaderExiting(true), remainingTime);
  }, []);

  return (
    <>
      <AnalyticsTracker />
      <ScrollToTop />
      {isPreloading && (
        <Preloader
          exiting={isPreloaderExiting}
          onExit={() => setIsPreloading(false)}
        />
      )}
      <Suspense fallback={<div className="grid min-h-[60vh] place-items-center text-sm text-muted-foreground">Loading TechVers...</div>}>
        <Routes>
          <Route element={<Layout onReady={finishPreloading} />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/category/:categoryId" element={<ServicesPage />} />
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
