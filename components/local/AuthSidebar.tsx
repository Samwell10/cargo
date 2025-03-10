"use client";
import React from "react";
import {
  DollarSign,
  ListChecks,
  Loader2,
  Lock,
  LogOut,
  UserPlus,
} from "lucide-react";
import { useLogoutMutation } from "@/redux/appData";
import { getCookie } from "@/lib/session";
import { usePathname } from "next/navigation";

export default function AuthSidebar() {
  const pathname = usePathname();
  const [logout, { isLoading }] = useLogoutMutation();
  const refreshToken = getCookie("refresh_token");
  const handleLogout = async () => {
    const credentials = {
      refresh_token: refreshToken,
    };
    await logout(credentials);
  };

  const isActive = (stepPath: string) => pathname.includes(stepPath);
  return (
    <div className='dark:bg-[#161616] dark:text-gray-100 p-3 flex flex-col h-full'>
      {/* Logo */}
      <div className='mb-4'>
        <h1 className='text-[28px] font-bold dark:text-gray-100 text-[#161616] font-satoshi'>
          cargopaid
        </h1>
      </div>

      <div className='mt-7 flex-grow'>
        {/* Step 1 */}
        <div className='flex items-start space-x-3'>
          <div className='flex flex-col items-center'>
            <div
              className={`w-12 h-12 flex items-center justify-center rounded-[12px] border bg-[#F1F1F1] dark:bg-[#1f1f1f] ${
                isActive("onboarding/kyc")
                  ? "text-primary border-primary dark:border-primary"
                  : "text-[#161616]/50 dark:border-gray-700"
              }`}
            >
              <UserPlus
                className={`w-5 h-5 ${
                  isActive("onboarding/kyc")
                    ? "text-primary"
                    : "text-[#161616]/50 dark:text-gray-400"
                }`}
              />
              {/* <Image
                src='/icons/UserPlus.png'
                className=''
                alt=''
                width={20}
                height={20}
              /> */}
            </div>
            <div className='min-h-10 h-full border-l-2 flex-grow dark:border-gray-600' />
          </div>
          <div className='mt-1'>
            <p
              className={`text-base font-medium ${
                isActive("onboarding/kyc")
                  ? "text-primary"
                  : "text-[#161616]/50 dark:text-gray-400"
              }`}
            >
              Create Account & KYC
            </p>
            <p className='text-sm text-[#5C5C5C] dark:text-gray-400'>
              Sign up and verify your identity
            </p>
          </div>
        </div>

        {/* Step 2 */}
        <div className='flex items-start space-x-4'>
          <div className='flex flex-col items-center'>
            <div
              className={`w-12 h-12 flex items-center justify-center rounded-[12px] border bg-[#F1F1F1] dark:bg-gray-800 ${
                isActive("onboarding/connect-payment")
                  ? "text-primary border-primary dark:border-primary"
                  : "text-[#161616]/50 dark:border-gray-400"
              }`}
            >
              <DollarSign
                className={`w-5 h-5 ${
                  isActive("onboarding/connect-payment")
                    ? "text-primary"
                    : "text-[#161616]/50 dark:text-gray-400"
                }`}
              />
            </div>
            <div className='min-h-10 h-full border-l-2 flex-grow dark:border-gray-600' />
          </div>
          <div className='mt-1'>
            <p
              className={`text-base font-medium ${
                isActive("onboarding/connect-payment")
                  ? "text-primary"
                  : "text-[#161616]/50 dark:text-gray-400"
              }`}
            >
              Connect Payment Methods
            </p>
            <p className='text-sm text-[#5C5C5C]/50 dark:text-gray-500'>
              Set up payment methods
            </p>
          </div>
        </div>

        {/* Step 3 */}
        {/* <div className='flex items-start space-x-4'>
          <div className='flex flex-col items-center'>
            <div
              className={`w-12 h-12 flex items-center justify-center rounded-[12px] border bg-[#F1F1F1] dark:bg-gray-800 ${
                isActive("onboarding/secure-account")
                  ? "text-primary border-primary dark:border-primary"
                  : "text-[#161616]/50 dark:border-gray-700"
              }`}
            >
              <Lock
                className={`w-5 h-5 ${
                  isActive("onboarding/secure-account")
                    ? "text-primary"
                    : "text-[#161616]/50 dark:text-gray-400"
                }`}
              />
            </div>
            <div className='min-h-10 h-full border-l-2 flex-grow dark:border-gray-600' />
          </div>
          <div className='mt-1'>
            <p
              className={`text-base font-medium ${
                isActive("onboarding/secure-account")
                  ? "text-primary"
                  : "text-[#161616]/50 dark:text-gray-400"
              }`}
            >
              Start Secure Transactions
            </p>
            <p className='text-sm text-[#5C5C5C]/50 dark:text-gray-500'>
              Safe and secure payments
            </p>
          </div>
        </div> */}

        {/* Step 4 */}
        <div className='flex items-start space-x-4'>
          <div className='flex flex-col items-center'>
            <div
              className={`w-12 h-12 flex items-center justify-center rounded-[12px] border bg-[#F1F1F1] dark:bg-gray-800 ${
                isActive("onboarding/track")
                  ? "text-primary border-primary dark:border-primary"
                  : "text-[#161616]/50 dark:border-gray-700"
              }`}
            >
              <ListChecks
                className={`w-5 h-5 ${
                  isActive("onboarding/track")
                    ? "text-primary"
                    : "text-[#161616]/50 dark:text-gray-400"
                }`}
              />
            </div>
          </div>
          <div className='mt-1'>
            <p
              className={`text-base font-medium ${
                isActive("onboarding/track")
                  ? "text-primary"
                  : "text-[#161616]/50 dark:text-gray-400"
              }`}
            >
              Track & release Payments
            </p>
            <p className='text-sm text-[#5C5C5C]/50 dark:text-gray-500'>
              Track and manage payment statuses
            </p>
          </div>
        </div>
      </div>
      {/* Footer */}
      <div className='mt-auto space-y-4'>
        <div
          className='flex items-center space-x-4 cursor-pointer hover:bg-gray-800 rounded-[16px] p-2' 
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
        {/* <div className='flex items-center space-x-4'>
          <div className='w-8 h-8 flex items-center justify-center text-gray-400 dark:text-gray-500'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-5 w-5'
              viewBox='0 0 20 20'
              fill='currentColor'
            >
              <path d='M3 3.5a.5.5 0 01.5-.5h13a.5.5 0 010 1h-13a.5.5 0 01-.5-.5zM3 7a.5.5 0 01.5-.5h13a.5.5 0 010 1h-13A.5.5 0 013 7zm0 3.5a.5.5 0 01.5-.5h13a.5.5 0 010 1h-13a.5.5 0 01-.5-.5z' />
            </svg>
          </div>
          <p className='text-sm text-gray-500 dark:text-gray-400'>Help</p>
        </div> */}
        {/* <div className='flex items-center space-x-4'>
          <div className='w-8 h-8 flex items-center justify-center text-gray-400 dark:text-gray-500'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='h-5 w-5'
              viewBox='0 0 20 20'
              fill='currentColor'
            >
              <path d='M4 3a2 2 0 100 4h12a2 2 0 100-4H4zM3 8h14v9a2 2 0 01-2 2H5a2 2 0 01-2-2V8zm9 3a1 1 0 00-2 0v2a1 1 0 002 0v-2z' />
            </svg>
          </div>
          <p className='text-sm text-gray-500 dark:text-gray-400'>Settings</p>
        </div> */}
      </div>
    </div>
  );
}
