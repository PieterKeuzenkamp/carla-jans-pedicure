import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Cadeaubon from "./pages/Cadeaubon";
import Admin from "./pages/Admin";
import MijnAfspraken from "./pages/MijnAfspraken";
import CookieBanner from "./components/CookieBanner";
import NoNewClientsBanner from "./components/NoNewClientsBanner";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/cadeaubon"} component={Cadeaubon} />
      <Route path={"/admin"} component={Admin} />
      <Route path={"/mijn-afspraken"} component={MijnAfspraken} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster richColors position="top-right" />
          <NoNewClientsBanner />
          <Router />
          <CookieBanner />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
