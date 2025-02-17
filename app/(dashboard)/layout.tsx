"use client";
import { useEffect, useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/local/dashboard-sidebar";
import Header from "@/components/local/Header";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [openSidebar, setOpenSidebar] = useState(false);
  useEffect(() => {
    console.log(openSidebar);
  });
  return (
    // <div className='bg-secondary min-h-screen flex flex-col '>
    <div className='grid grid-rows-[auto,1fr] grid-cols-1 min-h-screen'>
      {/* Fixed Header */}
      {/* <header className=' '> */}
      <Header
        openSidebar={openSidebar}
        setOpenSidebar={(openSidebar) => setOpenSidebar(openSidebar)}
        open={open}
        setOpen={(open) => setOpen(open)}
      />

      {/* Adjust padding-top based on Header height */}
      <div className='flex'>
        <SidebarProvider open={openSidebar} onOpenChange={setOpenSidebar}>
          <DashboardSidebar />
          <aside className='bg-white dark:bg-black lg:px-5 px-2 py-2 w-full overflow-y-auto'>
            {/* <span className='lg:hidden'>
              <SidebarTrigger />
            </span> */}
            <div
              className={`transition-all duration-300 ${
                open ? "mr-[32%]" : ""
              }`}
            >
              {children}
            </div>
          </aside>
        </SidebarProvider>
      </div>
    </div>
  );
}
