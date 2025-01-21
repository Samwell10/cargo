import AuthSidebar from "@/components/local/AuthSidebar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex bg-secondary dark:bg-gray-900 p-3">
      {/* Sidebar remains fixed */}
      <div className="w-1/4 h-screen max-h-screen  flex flex-col p-6 overflow-hidden fixed top-0 left-0">
        <AuthSidebar />
      </div>

      {/* Content section scrollable */}
      <div className="bg-white dark:bg-gray-800 dark:text-white shadow p-40 w-full lg:w-3/4 min-h-screen flex items-start justify-start ml-[25%] overflow-y-auto rounded-[16px]">
        {children}
      </div>
    </div>
  );
}
