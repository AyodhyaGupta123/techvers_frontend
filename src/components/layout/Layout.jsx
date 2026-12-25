import { useEffect } from "react";
import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingContactAssistant from "./FloatingContactAssistant";

export default function Layout({ onReady }) {
  useEffect(() => {
    onReady?.();
  }, [onReady]);

  return (
    <div
      id="top"
      className="glossy-shell relative min-h-screen text-foreground overflow-x-hidden"
    >
      <Navbar />

      <main className="relative pt-16 sm:pt-18 lg:pt-20">
        <Outlet />
      </main>

      <Footer />
      <FloatingContactAssistant />
    </div>
  );
}
