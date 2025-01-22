// import AuthSidebar from "@/components/local/AuthSidebar";

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <div className="flex bg-secondary dark:bg-gray-900 p-2">
//       {/* Sidebar remains fixed */}
//       <div className="w-1/4 h-screen max-h-screen  flex flex-col p-2 overflow-hidden fixed top-0 left-0">
//         <AuthSidebar />
//       </div>

//       {/* Content section scrollable */}
//       <div className="bg-white dark:bg-gray-800 dark:text-white shadow px-[100px] py-[60px] w-full lg:w-3/4 min-h-screen flex items-start justify-start ml-[25%] overflow-y-auto rounded-[16px]">
//         {children}
//       </div>
//     </div>
//   );
// }


import AuthSidebar from "@/components/local/AuthSidebar";
import MobileSteps from "@/components/local/MobileSteps";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col bg-secondary dark:bg-gray-900 p-2">
      {/* Sidebar for desktop */}
      <div className="hidden lg:flex w-1/4 h-screen max-h-screen flex-col p-2 overflow-hidden fixed top-0 left-0">
        <AuthSidebar />
      </div>

      {/* Mobile horizontal steps */}
      <div className="lg:hidden bg-white dark:bg-gray-800 p-2 mb-4 rounded-md shadow fixed top-0 ">
        <MobileSteps />
      </div>

      {/* Content section */}
      <div className="mt-[120px] lg:mt-0 bg-white dark:bg-gray-800 dark:text-white shadow p-4 lg:px-[100px] lg:py-[60px] w-full lg:w-3/4 min-h-screen flex items-start justify-start lg:ml-[25%] rounded-[16px]">
        {children}
      </div>
    </div>
  );
}

