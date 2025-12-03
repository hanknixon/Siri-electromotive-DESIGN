import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Our Approach & Offerings
import OurApproach from "./pages/our-approach";


// Product Pages
import OurOfferings from "./pages/our-offerings";
import Products from "./pages/page/Products";

// Service Pages
import ChargerServices from "./pages/page/charger-services";
import CMSServices from "./pages/page/cms-services";
import Consulting from "./pages/page/consulting";
import Solutions from "./pages/page/solutions";

// Verticals
import Fleets from "./pages/verticals/fleets";
import Workplace from "./pages/verticals/workplace";
import Residential from "./pages/verticals/residential";
import CPOs from "./pages/verticals/cpos";
import RetailHospitality from "./pages/verticals/retail-hospitality";
import EnergyStorage from "./pages/verticals/energy-storage";

// OEM Pages
import EVOEMs from "./pages/page/evoems";
import EVSEOEMs from "./pages/page/evseoems";

// Innovation Pages
import TechSpeak from "./pages/innovation/tech-speak";
import UpcomingReleases from "./pages/innovation/upcoming-releases";

// Company Pages
import AboutUs from "./pages/company/AboutUs";
import Team from "./pages/page/team";
import ContactUs from "./pages/company/ContactUs";
import Careers from "./pages/page/Careers";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Home */}
          <Route path="/" element={<Index />} />
          
          {/* Our Approach & Offerings */}
          <Route path="/our-approach" element={<OurApproach />} />
          <Route path="/our-offerings" element={<OurOfferings />} />
          
          {/* Product Pages */}
          <Route path="/page/products" element={<Products />} />
          
          {/* Service Pages */}
          <Route path="/page/charger-services" element={<ChargerServices />} />
          <Route path="/page/cms-services" element={<CMSServices />} />
          <Route path="/page/consulting" element={<Consulting />} />
          <Route path="/page/solutions" element={<Solutions />} />
          
          {/* Verticals */}
          <Route path="/verticals/fleets" element={<Fleets />} />
          <Route path="/verticals/workplace" element={<Workplace />} />
          <Route path="/verticals/residential" element={<Residential />} />
          <Route path="/verticals/cpos" element={<CPOs />} />
          <Route path="/verticals/retail-hospitality" element={<RetailHospitality />} />
          <Route path="/verticals/energy-storage" element={<EnergyStorage />} />
          
          {/* OEM Pages */}
          <Route path="/page/evoems" element={<EVOEMs />} />
          <Route path="/page/evseoems" element={<EVSEOEMs />} />
          
          {/* Innovation */}
          <Route path="/innovation/tech-speak" element={<TechSpeak />} />
          <Route path="/innovation/upcoming-releases" element={<UpcomingReleases />} />
          
          {/* Company */}
          <Route path="/company/about-us" element={<AboutUs />} />
          <Route path="/page/careers" element={<Careers />} />
          <Route path="/company/ContactUs" element={<ContactUs />} />
          
          {/* 404 - Keep this last */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;