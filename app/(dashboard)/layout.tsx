"use client";
import { useEffect, useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/local/dashboard-sidebar";
import Header from "@/components/local/Header";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [openNotification, setOpenNotification] = useState(false);
  const [openSidebar, setOpenSidebar] = useState(false);
  useEffect(() => {
    console.log(openSidebar);
  }, [openSidebar]);
  const isMobile = useIsMobile();
  return (
    // <div className='bg-secondary min-h-screen flex flex-col '>
    <div className="bg-[#1A1A1A]">
      <Header
          openSidebar={openSidebar}
          setOpenSidebar={(openSidebar) => setOpenSidebar(openSidebar)}
          open={open}
          setOpen={(open) => setOpen(open)}
          openNotification={openNotification}
          setOpenNotification={(openNotification) => setOpenNotification(openNotification)}
        />
      <div className='grid grid-cols-[auto,1fr] py-[8px] px-[8px] min-h-screen bg-[#F1F1F1] rounded-[24px] dark:bg-[#161616] overflow-hidden'>
        <SidebarProvider
          className=''
          openSidebar={openSidebar}
        >
          <DashboardSidebar />
        </SidebarProvider>
        <div className='bg-white dark:bg-[#1B1B1B] rounded-[24px] h-[91vh] overflow-scroll scrollbar-none content'>
          <div
            className={`transition-all duration-300 rounded-t-[16px] p-[24px] w-full ${
              open && !isMobile ? "mr-[25%]" : ""
            }`}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
