"use client";
import { useEffect, useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/local/dashboard-sidebar";
import Header from "@/components/local/Header";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [openSidebar, setOpenSidebar] = useState(false);
  useEffect(() => {
    console.log(openSidebar);
  }, [openSidebar]);
  const isMobile = useIsMobile();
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
        <SidebarProvider openSidebar={openSidebar}>
          <DashboardSidebar />
          <aside className='bg-gray-100 dark:bg-black lg:px-5 px-2 py-2 w-full overflow-y-auto '>
            {/* <span className='lg:hidden'>
              <SidebarTrigger />
            </span> */}
            <div
              className={`transition-all duration-300 bg-white dark:bg-gray-800 rounded-t-[30px] p-2 ${
                open && !isMobile ? "mr-[32%]" : ""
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
