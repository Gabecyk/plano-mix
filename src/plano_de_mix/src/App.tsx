import { StrictMode } from "react";
import RouteSetup from "./components/setup/routes";
import { Toaster } from "@/components/ui/toaster";
import { UserProvider } from "./context/userContext";
import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { AppSidebar } from "./components/sidebar";

function App() {
  return (
    <StrictMode>
      <UserProvider>
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset className="flex-1">
            <SidebarTrigger />
            <RouteSetup />
          </SidebarInset>
        </SidebarProvider>
        <Toaster />
      </UserProvider>
    </StrictMode>
  );
}

export default App;
