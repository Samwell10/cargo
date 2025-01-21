import React from 'react'
import { DollarSign, ListChecks, Lock, UserRoundPlus } from "lucide-react";

export default function AuthSidebar() {
  return (
    <div>
      {" "}
        {/* Logo */}
        <div className="mb-6">
          <h1 className="text-[32px] font-bold text-[#161616] font-satoshi">
            cargopaid
          </h1>
        </div>

        <div className=" mt-10">
          <div className="flex items-start space-x-4">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 flex items-center justify-center text-primary rounded-[12px] border bg-[#F1F1F1]-primary">
                <UserRoundPlus className="w-5 h-5 bg-secondary" />
              </div>

              <div
                className={`min-h-10 h-full border-l-2 border-2 flex-grow border-[#292929]/80`}
              />
            </div>
            <div className="mt-1">
              <p className="text-base font-medium text-[#161616]">
                Create Account & KYC
              </p>
              <p className="text-sm text-[#5C5C5C]">
                Sign up and verify your identity
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 flex items-center justify-center text-[#161616]/50  rounded-[12px] border bg-[#F1F1F1]">
                <DollarSign className="w-5 h-5" />
              </div>

              <div className={`min-h-10 h-full border-l-2 border flex-grow`} />
            </div>
            <div className="mt-1">
              <p className="text-base font-medium text-[#161616]/50">
                Connect Payment Methods{" "}
              </p>
              <p className="text-sm text-[#5C5C5C]/50">
                Set up payment methods{" "}
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 flex items-center justify-center text-[#161616]/50 rounded-[12px] border bg-[#F1F1F1]">
                <Lock className="w-5 h-5 text-[#161616]/50" />
              </div>

              <div className={`min-h-10 h-full border-l-2 border flex-grow`} />
            </div>
            <div className="mt-1">
              <p className="text-base font-medium text-[#161616]/50">
                Start Secure Transactions
              </p>
              <p className="text-sm text-[#5C5C5C]/50">
                Safe and secure payments
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 flex items-center justify-center text-[#161616]/50 rounded-[12px] border bg-[#F1F1F1]">
                <ListChecks className="w-5 h-5 text-[#161616]/50" />
              </div>

              {/* <div className={`min-h-10 h-full border-l-2 border flex-grow`} /> */}
            </div>
            <div className="mt-1">
              <p className="text-base font-medium text-[#161616]/50">
                Track & release Payments
              </p>
              <p className="text-sm text-[#5C5C5C]/50">
                Track and manage payment statuses
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="space-y-4 bottom-5 fixed">
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 flex items-center justify-center text-gray-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M3 3.5a.5.5 0 01.5-.5h13a.5.5 0 010 1h-13a.5.5 0 01-.5-.5zM3 7a.5.5 0 01.5-.5h13a.5.5 0 010 1h-13A.5.5 0 013 7zm0 3.5a.5.5 0 01.5-.5h13a.5.5 0 010 1h-13a.5.5 0 01-.5-.5z" />
              </svg>
            </div>
            <p className="text-sm text-gray-500">Help</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 flex items-center justify-center text-gray-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M4 3a2 2 0 100 4h12a2 2 0 100-4H4zM3 8h14v9a2 2 0 01-2 2H5a2 2 0 01-2-2V8zm9 3a1 1 0 00-2 0v2a1 1 0 002 0v-2z" />
              </svg>
            </div>
            <p className="text-sm text-gray-500">Settings</p>
          </div>
        </div>
      </div>
    
  );
}
