"use client";
import {
  CreditCard,
  File,
  Home,
  Loader2,
  LogOut,
  MessageCircleMore,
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
import { getCookie } from "@/lib/session";
import { useLogoutMutation } from "@/redux/appData";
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
    title: "Document",
    url: "/document",
    icon: File,
  },
  {
    title: "Communication",
    url: "/communication",
    icon: MessageCircleMore,
  },
];

// Ticket items for the second section.
const ticketItems = [
  {
    title: "New",
    url: "#",
    badge: 5,
  },
  {
    title: "In Progress",
    url: "#",
    badge: 3,
  },
  {
    title: "Complete",
    url: "#",
    badge: 8,
  },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const [logout, { isLoading }] = useLogoutMutation();
  const refreshToken = getCookie("refresh_token");
  const handleLogout = async () => {
    const credentials = {
      refresh_token: refreshToken,
    };
    await logout(credentials);
  };
  return (
    <Sidebar>
      <SidebarHeader className='p-4'>
        <h1 className='text-[24px] font-bold text-[#161616] dark:text-gray-300 font-satoshi'>
          cargopaid
        </h1>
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
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.includes(item.url)}
                  >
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

        {/* Tickets Section */}
        <SidebarGroup>
          <SidebarGroupLabel>TICKETS</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {ticketItems.map((item) => (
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
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className='space-y-4'>
          <div
            className='flex items-center space-x-4 cursor-pointer hover:bg-gray-300'
            onClick={handleLogout}
          >
            <div className='w-8 h-8 flex items-center justify-center text-gray-400 dark:text-gray-500'>
              {isLoading ? (
                <Loader2 className='w-5 h-5 animate-spin' />
              ) : (
                <LogOut className='w-5 h-5' />
              )}
            </div>
            <p className='text-sm text-gray-500 dark:text-gray-400'>Logout</p>
          </div>
          <div className='flex items-center space-x-4'>
            <div className='w-8 h-8 flex items-center justify-center text-gray-400'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-5 w-5'
                viewBox='0 0 20 20'
                fill='currentColor'
              >
                <path d='M3 3.5a.5.5 0 01.5-.5h13a.5.5 0 010 1h-13a.5.5 0 01-.5-.5zM3 7a.5.5 0 01.5-.5h13a.5.5 0 010 1h-13A.5.5 0 013 7zm0 3.5a.5.5 0 01.5-.5h13a.5.5 0 010 1h-13a.5.5 0 01-.5-.5z' />
              </svg>
            </div>
            <p className='text-sm text-gray-500'>Help</p>
          </div>
          <div className='flex items-center space-x-4'>
            <div className='w-8 h-8 flex items-center justify-center text-gray-400'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                className='h-5 w-5'
                viewBox='0 0 20 20'
                fill='currentColor'
              >
                <path d='M4 3a2 2 0 100 4h12a2 2 0 100-4H4zM3 8h14v9a2 2 0 01-2 2H5a2 2 0 01-2-2V8zm9 3a1 1 0 00-2 0v2a1 1 0 002 0v-2z' />
              </svg>
            </div>
            <p className='text-sm text-gray-500'>Settings</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
