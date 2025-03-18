"use client";
import {
  ChevronRight,
  CreditCard,
  File,
  Home,
  MessageCircleMore,
  PlusCircle,
  Settings,
  Ticket,
  Truck,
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
import { useGetChatRoomsQuery, useGetDashStatsQuery } from "@/redux/appData";

export function DashboardSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { data, error } = useGetDashStatsQuery(undefined);

  console.log("stat", data);
  const {
    data: allRooms,
    isLoading,
    refetch,
  } = useGetChatRoomsQuery(undefined);

  const chatsData = allRooms?.data || [];

  // console.log(allRooms && allRooms);

  const latestChat =
    chatsData
      .filter((chat: any) => chat.last_message)
      .sort(
        (a: any, b: any) =>
          new Date(b.last_message.timestamp).getTime() -
          new Date(a.last_message.timestamp).getTime()
      )[0]?.name || "default-room";

  const mainItems = [
    { title: "Dashboard", url: "/", icon: Home },
    // { title: "Cargo", url: "/cargo", icon: Truck },
    { title: "Contract", url: "/contract", icon: File },
    {
      title: "Communication",
      url: `/communication/rooms/${latestChat}`,
      icon: MessageCircleMore,
    },
    { title: "Payment", url: "/payment", icon: CreditCard },
  ];

  const ticketItems = [
    { title: "New", badge: data?.data?.ticket_status_counts?.new },
    {
      title: "In Progress",
      badge: data?.data?.ticket_status_counts?.in_progress,
    },
    { title: "Complete", badge: data?.data?.ticket_status_counts?.completed },
    {
      title: "Pending Payment",
      badge: data?.data?.ticket_status_counts?.pending_payment,
    },
  ];

  return (
    <Sidebar className="-my-[50px]">
      <SidebarContent className='bg-secondary dark:bg-[#161616]'>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <h1 className='hidden md:block ml-[10px] text-[24px] font-satoshi text-[#161616] dark:text-gray-300'>
                cargopaid
              </h1>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.url}>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <Separator className='my-1 w-[90%] mx-auto' />

        {/* <SidebarGroup>
          <SidebarGroupLabel className='flex justify-between items-center'>
            Apps <ChevronRight />
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <a href='#' className='flex items-center gap-2'>
                    <PlusCircle />
                    <span>Add apps</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup> */}
        {/* <Separator className='my-1 w-[90%] mx-auto' /> */}

        <SidebarGroup>
          <SidebarMenuItem className='list-none mb-2'>
            <SidebarMenuButton asChild isActive={pathname === "/tickets"}>
              <a href='/tickets' className='flex items-center gap-2 w-full'>
                <Ticket className='' />
                <span>TICKETS</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarGroupContent>
            <SidebarMenu>
              {ticketItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <div className='flex items-center justify-between w-full px-2 mb-[14px] ml-[6px]'>
                    <span>{item.title}</span>
                    <span className='bg-gray-200 text-gray-800 text-xs font-semibold px-2 py-1 rounded-full'>
                      {item.badge}
                    </span>
                  </div>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className='bg-secondary dark:bg-[#161616]'>
        <div className='space-y-4'>
          <div
            onClick={() => setOpen(!open)}
            className='flex items-center space-x-2 hover:bg-gray-300 p-1 cursor-pointer rounded-[12px]'
          >
            <Settings className='w-4 h-4 text-gray-400' />
            <p className='text-sm text-gray-500'>Settings</p>
          </div>
        </div>
      </SidebarFooter>
      <SettingsDrawer open={open} setOpen={setOpen} />
    </Sidebar>
  );
}
