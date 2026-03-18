import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
// import Sidebar from './components/dashboard/Sidebar'
import Topbar from "./components/dashboard/Topbar";
import Dashboard from "./pages/Dashboard";
import Members from "./pages/Members";
import Payments from "./pages/Payments";
import Settings from "./pages/Settings";
import { useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import Plans from "./pages/Plans";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "./components/dashboard/AppSidebar";
import { TooltipProvider } from "@/components/ui/tooltip";

function App() {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  return (
    <TooltipProvider>
      <BrowserRouter>
        {/* SidebarProvider manages the state and CSS variables */}
        <SidebarProvider
          defaultOpen
          style={{ "--sidebar-width-mobile": "100px" }}
        >
          <AppSidebar />

          {/* SidebarInset automatically adds margin-left on desktop */}
          <SidebarInset className="flex flex-col min-h-screen bg-gray-100 dark:bg-black">
            <Topbar />

            <main className="flex-1 p-4 md:p-6">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/members" element={<Members />} />
                <Route path="/payments" element={<Payments />} />
                <Route path="/plans" element={<Plans />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </main>
          </SidebarInset>
        </SidebarProvider>

        <Toaster position="top-center" theme={dark ? "dark" : "light"} />
      </BrowserRouter>
    </TooltipProvider>
  );
}

export default App;
