import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { MotionConfig, motion } from "framer-motion";
import DemoProvider from "@/components/site/DemoPopup";
import { usePointerSpotlight } from "@/components/site/motion";
import Navbar from "@/layout/Navbar";
import Footer from "@/layout/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Courses from "@/pages/Courses";
import Testimonials from "@/pages/Testimonials";
import FAQ from "@/pages/FAQ";
import Contact from "@/pages/Contact";
import Disclaimer from "@/pages/Disclaimer";
import Terms from "@/pages/Terms";
import Privacy from "@/pages/Privacy";
import NotFound from "@/pages/not-found";
import { usePageMeta } from "@/hooks/use-page-meta";

const queryClient = new QueryClient();

function Router() {
  const [location] = useLocation();
  usePointerSpotlight();
  usePageMeta(location);
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar />
      <motion.main
        key={location}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="flex-1"
      >
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/services" component={Services} />
          <Route path="/courses" component={Courses} />
          <Route path="/testimonials" component={Testimonials} />
          <Route path="/faq" component={FAQ} />
          <Route path="/contact" component={Contact} />
          <Route path="/disclaimer" component={Disclaimer} />
          <Route path="/terms" component={Terms} />
          <Route path="/privacy" component={Privacy} />
          <Route component={NotFound} />
        </Switch>
      </motion.main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}

/** `ssrPath` is only set while the build saves each page as HTML. */
function App({ ssrPath }: { ssrPath?: string }) {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")} ssrPath={ssrPath}>
          <MotionConfig reducedMotion="user">
            <DemoProvider>
              <Router />
            </DemoProvider>
          </MotionConfig>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
