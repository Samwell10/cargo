"use client"
import Card from "@/components/local/auth-payment/Card";
import React from "react";

export default function CardDetails() {
  return (
    <div className='w-full'>
      <h1 className='text-xl lg:text-[40px] font-medium mb-4 font-satoshi'>
        Connect Payment
      </h1>
      <p className='text-sm text-gray-500 mb-6'>Enter card details.</p>
      <Card initialData={undefined} onClose={() => {}} />
    </div>
  );
}
