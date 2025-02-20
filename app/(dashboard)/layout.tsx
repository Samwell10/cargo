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

      <SidebarProvider
        className='bg-secondary'
        openSidebar={openSidebar}
      >
        <DashboardSidebar />
        <div
          className={`transition-all duration-300 rounded-t-[16px] p-2 w-full ${
            open && !isMobile ? "mr-[25%]" : ""
          }`}
        >
          {children}
        </div>
      </SidebarProvider>
    </div>
  );
}
