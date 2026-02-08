import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import Home from "./pages/Home";
import Simulator from "./pages/Simulator";
import Emergency from "./pages/Emergency";
import Learn from "./pages/Learn";
import Progress from "./pages/Progress";
import Assistant from "./pages/Assistant";
import SavingsGoals from "./pages/SavingsGoals";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster position="top-center" richColors />
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/simulator" element={<Simulator />} />
            <Route path="/emergency" element={<Emergency />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/assistant" element={<Assistant />} />
            <Route path="/savings-goals" element={<SavingsGoals />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
