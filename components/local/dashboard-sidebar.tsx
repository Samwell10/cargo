"use client";
import {
  ChevronRight,
  CreditCard,
  File,
  Home,
  MessageCircleMore,
  PlusCircle,
  Settings,
  SidebarIcon,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { usePathname } from "next/navigation";
import { SettingsDrawer } from "./Settings";
import { useState } from "react";
// Menu items for the first section.
const mainItems = [
  {
    title: "Dashboard",
    url: "/",
    icon: Home,
  },
  {
    title: "Payment",
    url: "/payment",
    icon: CreditCard,
  },
  {
    title: "Contract",
    url: "/contract",
    icon: File,
  },
  {
    title: "Communication",
    url: "/communication",
    icon: MessageCircleMore,
  },
];

// Ticket items for the second section.
// const ticketItems = [
//   {
//     title: "New",
//     url: "#",
//     badge: 5,
//   },
//   {
//     title: "In Progress",
//     url: "#",
//     badge: 3,
//   },
//   {
//     title: "Complete",
//     url: "#",
//     badge: 8,
//   },
// ];

export function DashboardSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <Sidebar>
      <SidebarHeader className='p-4'>
        {/* <h1 className='text-[24px] font-bold text-[#161616] dark:text-gray-300 font-satoshi'>
          cargopaid
        </h1> */}
      </SidebarHeader>
      <SidebarContent className=''>
        {/* Main Section */}
        <SidebarGroup>
          {/* <SidebarGroupLabel>Application</SidebarGroupLabel> */}
          <SidebarGroupContent className=''>
            <SidebarMenu>
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  {/* <SidebarMenuButton asChild isActive={item.url === pathname}> */}
                  <SidebarMenuButton asChild isActive={pathname === item.url}>
                    <a href={item.url} className=''>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Divider */}
        <Separator className='my-2 w-[90%] mx-auto' />

        {/* Apps Section */}
        <SidebarGroup>
          <SidebarGroupLabel className='flex justify-between items-center'>
            Apps <ChevronRight />
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {/* {ticketItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a
                      href={item.url}
                      className='flex items-center justify-between'
                    >
                      <span>{item.title}</span>
                      <span className='bg-gray-200 text-gray-800 text-xs font-semibold px-2 py-1 rounded-full'>
                        {item.badge}
                      </span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))} */}

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href={"#"} className='flex items-center gap-2'>
                    <PlusCircle />
                    <span>Add apps</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className='space-y-4'>
          <div
            onClick={() => setOpen(!open)}
            className='flex items-center space-x-2 hover:bg-gray-300 p-1 cursor-pointer rounded-[12px]'
          >
            <div className=' text-gray-400'>
              <Settings className='w-4 h-4' />
            </div>
            <p className='text-sm text-gray-500'>Settings</p>
          </div>
        </div>
      </SidebarFooter>
      <SettingsDrawer open={open} setOpen={(open) => setOpen(open)} />
    </Sidebar>
  );
}
