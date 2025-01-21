import { ModeToggle } from "@/components/local/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Globe, Bell } from "lucide-react";

export default function TopNav() {
  return (
    <div className="flex items-center justify-between bg-white rounded-[16px]">
      {/* Search Bar */}
      <div className="relative flex items-center w-1/3">
        <Search className="absolute left-4 text-gray-500 w-5 h-5" />
        <Input
          type="text"
          placeholder="Search"
          className="pl-10 bg-transparent focus:outline-none text-sm text-gray-700 w-full rounded-[999px]"
        />
      </div>

      <ModeToggle />


      {/* Action Buttons */}
      <div className="flex items-center gap-4">
        {/* Language Selector */}
        <Button className="flex items-center bg-gray-100 px-4 py-2 rounded-full">
          <Globe className="w-5 h-5 text-gray-500" />
          <span className="ml-2 text-sm font-medium text-gray-700">ENG</span>
          <span className="ml-1 text-gray-500">&#9660;</span> {/* Down arrow */}
        </Button>

        {/* Notifications */}
        <Button className="flex items-center bg-gray-100 px-4 py-2 rounded-full">
          <Bell className="w-5 h-5 text-gray-500" />
          <span className="ml-2 text-sm font-medium text-gray-700">
            Notification
          </span>
        </Button>

        {/* Profile */}
        <Button className="flex items-center bg-gray-100 px-4 py-2 rounded-full">
          <div className="w-8 h-8 flex items-center justify-center bg-gray-300 rounded-full text-sm font-semibold text-black">
            TS
          </div>
          <div className="ml-2">
            <p className="text-sm font-medium text-black">Tony Stark</p>
            <p className="text-xs text-gray-500">Admin</p>
          </div>
          <span className="ml-1 text-gray-500">&#9660;</span> {/* Down arrow */}
        </Button>
      </div>
    </div>
  );
}
