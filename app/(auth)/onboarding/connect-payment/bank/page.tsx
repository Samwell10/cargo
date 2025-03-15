"use client";

import BankAccount from "@/components/local/auth-payment/BankAccount";
import React from "react";

export default function BankDetails() {
  return (
    <div className='w-full'>
      <h1 className='text-xl lg:text-[40px] font-medium mb-4 font-satoshi'>
        Connect Payment
      </h1>
      <p className='text-sm text-gray-500 mb-6'>Enter bank details.</p>
      <BankAccount initialData={undefined} onClose={() => {}} />
    </div>
  );
}
