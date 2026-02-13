import { SidebarProvider } from "../shadcn/ui/sidebar";
import { TooltipProvider } from "../shadcn/ui/tooltip";
import AppHeader from "./header";
import { AppSidebar } from "./sidebar";

export default async function LayoutProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <TooltipProvider>
        <SidebarProvider>
          <div className="flex flex-col h-screen w-screen">
            <AppHeader />
            <main className="h-[calc(100vh-60px)] w-full flex">
              <AppSidebar />
              <div className="flex flex-1 flex-col overflow-y-auto h-full p-4">
                {children}
              </div>
            </main>
          </div>
        </SidebarProvider>
      </TooltipProvider>
    </>
  );
}
