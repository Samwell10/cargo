"use client";
import { ModeToggle } from "@/components/local/theme-toggle";
import { Input } from "@/components/ui/input";
import {
  Search,
  Globe,
  Bell,
  LogOut,
  Sun,
  Moon,
  Settings,
  User2,
  Bot,
  Clock,
  Edit,
  X,
  Loader2,
  Menu,
} from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "next-themes";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import ChatAI from "./ChatAI";
import { Separator } from "../ui/separator";
import { useLogoutMutation } from "@/redux/appData";
import { getCookie } from "@/lib/session";

export default function Header({
  open,
  setOpen,
  openSidebar,
  setOpenSidebar,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  openSidebar: boolean;
  setOpenSidebar: (open: boolean) => void;
}) {
  const [languageCode, setLanguageCode] = useState<string>("en");
  const codeMap: { en: string; fr: string; es: string } = {
    en: "en",
    fr: "fr",
    es: "es",
  };

  return (
    <div className='flex items-center justify-between p-3 w-full bg-secondary   sticky top-0 dark:bg-black z-50'>
      {/* Search Bar */}
      <h1 className='hidden lg:block text-[24px] font-bold text-[#161616] dark:text-gray-300 font-satoshi'>
        namat technology
      </h1>
      <Menu
        onClick={() => setOpenSidebar(!openSidebar)}
        className='w-6 h-6 cursor-pointer lg:hidden'
      />
      <div className='relative flex items-center lg:w-1/3 w-1/2'>
        <Search className='absolute left-4 text-gray-500 dark:text-gray-400 w-4 h-4' />
        <Input
          type='text'
          placeholder='Search'
          className='pl-10 bg-transparent focus:outline-none text-sm text-gray-700 dark:text-gray-300 w-full rounded-[999px] dark:bg-gray-800 dark:placeholder-gray-500'
        />
      </div>

      {/* Action Buttons */}
      <div className='flex items-center gap-2'>
        {/* Language Selector */}
        {/* <div className='hidden lg:block'>
          <Select
            onValueChange={(value: "en" | "fr" | "es") => {
              // Update language code based on selected value
              setLanguageCode(codeMap[value]);
            }}
          >
            <SelectTrigger className='flex gap-2 items-center bg-gray-100 dark:bg-gray-800 px-4 py-1 rounded-full'>
              <Globe className='w-4 h-4 text-gray-500 dark:text-gray-400' />
              <span className='ml-2 text-sm font-medium text-gray-700 dark:text-gray-300'>
                {languageCode}
              </span>
            </SelectTrigger>
            <SelectContent className='dark:bg-gray-800'>
              <SelectItem value='en'>English</SelectItem>
              <SelectItem value='fr'>French</SelectItem>
              <SelectItem value='es'>Spanish</SelectItem>
            </SelectContent>
          </Select>
        </div> */}

        <button className='hidden lg:flex items-center bg-gray-100 dark:bg-gray-800 px-4 py-1 rounded-[16px] hover:border hover:border-gray-200 dark:hover:border-gray-700'>
          <Bot
            onClick={() => setOpen(!open)}
            className='w-5 h-5 text-gray-500 dark:text-gray-400'
          />
          {/* <span className='ml-2 text-sm font-medium text-gray-700 dark:text-gray-300'>
            Notification
          </span> */}
        </button>

        {/* Notifications */}
        <button className='flex items-center bg-gray-100 dark:bg-gray-800 px-4 py-1 rounded-[12px] hover:border hover:border-gray-200 dark:hover:border-gray-700'>
          <Bell className='w-5 h-5 text-gray-500 dark:text-gray-400' />
          {/* <span className='ml-2 text-sm font-medium text-gray-700 dark:text-gray-300'>
            Notification
          </span> */}
        </button>
        {/* Profile */}
        <UserProfileComponent />

        {/* Icons for Mobile */}
        {/* <div className='flex lg:hidden items-center gap-4'>
          <Globe className='w-6 h-6 text-gray-500 dark:text-gray-400' />
          <Bell className='w-6 h-6 text-gray-500 dark:text-gray-400' />
          <div className='w-6 h-6 flex items-center justify-center bg-gray-300 dark:bg-gray-600 rounded-full text-sm font-semibold text-black dark:text-white'>
            TS
          </div>
        </div> */}
      </div>
      <SkipperAi open={open} setOpen={(open) => setOpen(open)} />
    </div>
  );
}

function UserProfileComponent() {
  const { setTheme } = useTheme();
  const [logout, { isLoading }] = useLogoutMutation();
  const refreshToken = getCookie("refresh_token");
  const handleLogout = async () => {
    const credentials = {
      refresh_token: refreshToken,
    };
    await logout(credentials);
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <div className='flex items-center bg-gray-100 dark:bg-gray-800 px-4 py-1 rounded-[12px] hover:border hover:border-gray-200 dark:hover:border-gray-700'>
          <div className='p-1 flex items-center justify-center bg-gray-300 dark:bg-gray-600 rounded-[12px] text-sm font-semibold text-black dark:text-white'>
            TS
          </div>
          <div className='hidden lg:block ml-2'>
            <p className='text-sm font-medium text-black dark:text-white'>
              Tony Stark
            </p>
          </div>
        </div>{" "}
      </DropdownMenuTrigger>
      <DropdownMenuContent className='w-56'>
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <User2 /> Profile
            {/* <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut> */}
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings /> Settings
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuGroup>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              {" "}
              <Sun className='h-[1rem] w-[1rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0' />
              <Moon className='absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100' />
              Theme
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuItem onClick={() => setTheme("light")}>
                  Light
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                  Dark
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                  System
                </DropdownMenuItem>{" "}
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          {isLoading ? (
            <Loader2 className=' animate-spin' />
          ) : (
            <LogOut className='' />
          )}
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function SkipperAi({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  return (
    <Sheet open={open} onOpenChange={() => {}} modal={false}>
      <SheetContent className='p-0 rounded-t-[16px] border shadow-md' pushPage>
        <SheetHeader className='py-1 '>
          <div className='flex items-center justify-between w-full px-2'>
            <span className=''>
              <div className='cursor-pointer rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none'>
                <Clock className='h-5 w-5' />
                <span className='sr-only'>history</span>
              </div>{" "}
            </span>
            <SheetTitle className='text-base'>Skipper</SheetTitle>
            <span className='flex items-center gap-3'>
              <div className='cursor-pointer rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none'>
                <Edit className='h-5 w-5' />
                <span className='sr-only'>Edit</span>
              </div>{" "}
              <div
                onClick={() => setOpen(!open)}
                className='cursor-pointer rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none'
              >
                <X className='h-5 w-5' />
                <span className='sr-only'>Close</span>
              </div>
            </span>
          </div>
          <Separator className='my-2 w-full' />
        </SheetHeader>
        <div className='h-full flex flex-col'>
          <ChatAI />
        </div>
      </SheetContent>
    </Sheet>
  );
}
