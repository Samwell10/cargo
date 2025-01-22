import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/local/dashboard-sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-secondary p-2">
      <SidebarProvider>
        <DashboardSidebar />
        <main className="bg-white dark:bg-black rounded-[16px] lg:p-5 p-2 w-full">
          <span className="lg:hidden">
            <SidebarTrigger />
          </span>
          {children}
        </main>
      </SidebarProvider>
    </div>
  );
}
