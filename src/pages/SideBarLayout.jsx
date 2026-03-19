import { Outlet } from "react-router-dom";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "../components/dashboard/AppSidebar";
import Topbar from "../components/dashboard/Topbar";

export function SideBarLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <Topbar />
        <main className="flex-1 p-4 md:p-6">
          <Outlet /> {/* This is where Dashboard, Members, etc. will render */}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
