import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useState, type ReactNode } from "react";
import DocumentHead from "./components/DocumentHead";
import Index from "./pages/Index";
import Product from "./pages/Product";
import About from "./pages/About";
import Resources from "./pages/Resources";
import Contact from "./pages/Contact";
import Careers from "./pages/Careers";
import Legal from "./pages/Legal";
import HowItWorks from "./pages/HowItWorks";
import MissionZero from "./pages/MissionZero";
import WarehouseNearMissDetection from "./pages/WarehouseNearMissDetection";
import ForkliftPedestrianProximity from "./pages/ForkliftPedestrianProximity";
import HiVisWalkwayCompliance from "./pages/HiVisWalkwayCompliance";
import WarehouseSafetyIndicators from "./pages/WarehouseSafetyIndicators";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function MountAfterHydration({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) return null;
  return <>{children}</>;
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <MountAfterHydration>
          <Sonner />
        </MountAfterHydration>
        {children}
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <DocumentHead />
      <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/node" element={<Index />} />
          <Route path="/node/" element={<Index />} />
          <Route path="/product" element={<Product />} />
          <Route path="/product/" element={<Product />} />
          <Route path="/about" element={<About />} />
          <Route path="/about/" element={<About />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/" element={<Resources />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/contact/" element={<Contact />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/" element={<Careers />} />
          <Route path="/privacy" element={<Legal />} />
          <Route path="/privacy/" element={<Legal />} />
          <Route path="/terms" element={<Legal />} />
          <Route path="/terms/" element={<Legal />} />
          <Route path="/gdpr" element={<Legal />} />
          <Route path="/gdpr/" element={<Legal />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/how-it-works/" element={<HowItWorks />} />
          <Route path="/missionzero" element={<MissionZero />} />
          <Route path="/missionzero/" element={<MissionZero />} />
          <Route path="/warehouse-near-miss-detection" element={<WarehouseNearMissDetection />} />
          <Route path="/warehouse-near-miss-detection/" element={<WarehouseNearMissDetection />} />
          <Route path="/forklift-pedestrian-proximity-monitoring" element={<ForkliftPedestrianProximity />} />
          <Route path="/forklift-pedestrian-proximity-monitoring/" element={<ForkliftPedestrianProximity />} />
          <Route path="/hi-vis-ppe-walkway-compliance" element={<HiVisWalkwayCompliance />} />
          <Route path="/hi-vis-ppe-walkway-compliance/" element={<HiVisWalkwayCompliance />} />
          <Route path="/warehouse-safety-indicators" element={<WarehouseSafetyIndicators />} />
          <Route path="/warehouse-safety-indicators/" element={<WarehouseSafetyIndicators />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
    </>
  );
}

const App = () => (
  <AppProviders>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </AppProviders>
);

export default App;
