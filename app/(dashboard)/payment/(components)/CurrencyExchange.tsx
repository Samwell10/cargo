"use client"
import React, { useState } from "react";
import { ArrowLeftRight, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button"; // Replace with your button component if needed

export default function CurrencyExchange() {
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [amount] = useState(50);
  const exchangeRate = 0.92;

  const handleSwitchCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className=' p-6 rounded-[16px] w-full border bg-white dark:bg-[#1F1F1F] text-black dark:text-white'>
      {/* Header */}
      <div className='flex items-center justify-between mb-6'>
        <span className='text-gray-700 dark:text-gray-300 text-sm font-medium'>
          Currency
        </span>
        <span className='text-gray-500 dark:text-gray-300 text-sm'>
          1 {fromCurrency} = {exchangeRate} {toCurrency}
        </span>
      </div>

      {/* Main Content */}
      <div className='flex items-center gap-4'>
        {/* From Currency */}
        <div className='flex-1 flex items-center bg-gray-100 dark:bg-[#242424] p-4 rounded-[16px]'>
          <div className='flex flex-col'>
            <span className='text-2xl font-semibold'>
              {amount} {fromCurrency}
            </span>
            <span className='text-sm text-gray-500 dark:text-gray-200'>
              1 {fromCurrency} = {exchangeRate} {toCurrency}
            </span>
          </div>
        </div>

        {/* Switch Button */}
        <div className='flex justify-center items-center'>
          <Button
            className='p-3 bg-gray-100 dark:bg-[#242424] rounded-full hover:bg-gray-200 dark:hover:bg-gray-400'
            onClick={handleSwitchCurrencies}
          >
            <ArrowLeftRight className='w-5 h-5 text-gray-500' />
          </Button>
        </div>

        {/* To Currency */}
        <div className='flex-1 flex items-center bg-gray-100 dark:bg-[#242424] p-4 rounded-[16px]'>
          <div className='flex flex-col'>
            <span className='text-2xl font-semibold'>
              {(amount * exchangeRate).toFixed(2)} {toCurrency}
            </span>
            <span className='text-sm text-gray-500'>
              1 {fromCurrency} = {exchangeRate} {toCurrency}
            </span>
          </div>
        </div>
      </div>

      {/* Currency Selectors */}
      <div className='flex items-center justify-between mt-6'>
        {/* From Currency Selector */}
        <div className='flex items-center bg-gray-100 dark:bg-[#242424] px-4 py-2 rounded-full'>
          <span className='text-sm font-medium'>{fromCurrency}</span>
          <ChevronDown className='w-4 h-4 ml-2 text-gray-500' />
        </div>

        {/* To Currency Selector */}
        <div className='flex items-center bg-gray-100 dark:bg-[#242424] px-4 py-2 rounded-full'>
          <span className='text-sm font-medium'>{toCurrency}</span>
          <ChevronDown className='w-4 h-4 ml-2 text-gray-500' />
        </div>
      </div>
    </div>
  );
}
