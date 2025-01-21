import { SidebarProvider } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/local/dashboard-sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-secondary p-2">
      <SidebarProvider>
        <DashboardSidebar />
        <main className="bg-white dark:bg-black rounded-[16px] p-5 w-full">
          {/* <SidebarTrigger /> */}
          {children}
        </main>
      </SidebarProvider>
    </div>
  );
}
