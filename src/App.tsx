import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { WalletProvider } from "@/components/WalletProvider";
import LandingPage from "./pages/LandingPage";
import SendPage from "./pages/SendPage";
import DashboardPage from "./pages/DashboardPage";
import NotFound from "./pages/NotFound";
import "./index.css";

import { WagmiProvider } from "wagmi";
import { config } from "./wagmiConfig";

const App = () => (
  <WagmiProvider config={config}>
    <WalletProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/send" element={<SendPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </WalletProvider>
  </WagmiProvider>
);

export default App;
