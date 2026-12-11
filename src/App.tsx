import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { SeoManager } from "@/components/SeoManager";
import Index from "./pages/Index";
import About from "./pages/About";
import PracticeAreas from "./pages/PracticeAreas";
import Attorneys from "./pages/Attorneys";
import AttorneyProfile from "./pages/AttorneyProfile";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const pmsUrl = (import.meta.env.VITE_PMS_URL || "https://app.celawllp.com").replace(/\/+$/, "");

const ManagementRedirect = ({ path }: { path: string }) => {
  useEffect(() => {
    window.location.replace(`${pmsUrl}${path}`);
  }, [path]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground px-6 text-center">
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">Redirecting to C &amp; E Law Firm Staff Portal...</p>
        <a
          href={`${pmsUrl}${path}`}
          className="inline-block text-sm font-medium text-gold underline underline-offset-4"
        >
          Continue to Staff Portal
        </a>
      </div>
    </div>
  );
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <SeoManager />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<About />} />
            <Route path="/practice-areas" element={<PracticeAreas />} />
            <Route path="/attorneys" element={<Attorneys />} />
            <Route path="/attorneys/:id" element={<AttorneyProfile />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/staff/login" element={<ManagementRedirect path="/auth" />} />
            <Route path="/reset-password" element={<ManagementRedirect path="/auth" />} />
            <Route path="/dashboard" element={<ManagementRedirect path="/dashboard" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
