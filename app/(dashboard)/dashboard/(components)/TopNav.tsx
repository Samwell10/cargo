"use client";
import { ModeToggle } from "@/components/local/theme-toggle";
import { Input } from "@/components/ui/input";
import { Search, Globe, Bell } from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { useState } from "react";

export default function TopNav() {
  const [languageCode, setLanguageCode] = useState<string>("en");
  const codeMap: { en: string; fr: string; es: string } = {
    en: "en",
    fr: "fr",
    es: "es",
  };

  return (
    <div className="flex items-center justify-between rounded-[16px] p-4">
      {/* Search Bar */}
      <div className="relative flex items-center lg:w-1/3 w-1/2">
        <Search className="absolute left-4 text-gray-500 dark:text-gray-400 w-5 h-5" />
        <Input
          type="text"
          placeholder="Search"
          className="pl-10 bg-transparent focus:outline-none text-sm text-gray-700 dark:text-gray-300 w-full rounded-[999px] dark:bg-gray-800 dark:placeholder-gray-500"
        />
      </div>

      {/* Mode Toggle */}
      <div className="hidden lg:block">
        <ModeToggle />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-4">
        {/* Language Selector */}
        <div className="hidden lg:block">
          <Select
            onValueChange={(value: "en" | "fr" | "es") => {
              // Update language code based on selected value
              setLanguageCode(codeMap[value]);
            }}
          >
            <SelectTrigger className="flex gap-2 items-center bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-full">
              <Globe className="w-5 h-5 text-gray-500 dark:text-gray-400" />
              <span className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                {languageCode}
              </span>
            </SelectTrigger>
            <SelectContent className="dark:bg-gray-800">
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="fr">French</SelectItem>
              <SelectItem value="es">Spanish</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Notifications */}
        <button className="hidden lg:flex items-center bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-full">
          <Bell className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          <span className="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Notification
          </span>
        </button>

        {/* Profile */}
        <button className="hidden lg:flex items-center bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-full">
          <div className="w-8 h-8 flex items-center justify-center bg-gray-300 dark:bg-gray-600 rounded-full text-sm font-semibold text-black dark:text-white">
            TS
          </div>
          <div className="ml-2">
            <p className="text-sm font-medium text-black dark:text-white">
              Tony Stark
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Admin</p>
          </div>
          <span className="ml-1 text-gray-500 dark:text-gray-400">&#9660;</span>
        </button>

        {/* Icons for Mobile */}
        <div className="flex lg:hidden items-center gap-4">
          <Globe className="w-6 h-6 text-gray-500 dark:text-gray-400" />
          <Bell className="w-6 h-6 text-gray-500 dark:text-gray-400" />
          <div className="w-8 h-8 flex items-center justify-center bg-gray-300 dark:bg-gray-600 rounded-full text-sm font-semibold text-black dark:text-white">
            TS
          </div>
        </div>
      </div>
    </div>
  );
}
