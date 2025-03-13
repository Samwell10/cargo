"use client";

import React from "react";
import { Button } from "@/components/ui/button";

const Groupage = () => {
  return (
    <div className='bg-[#121212] text-white p-4 rounded-lg w-full max-w-5xl mx-auto'>
      {/* Header */}
      <div className='flex justify-between items-center mb-4'>
        <h2 className='text-xl font-semibold'>Groupage</h2>
        <div className='flex gap-4'>
          <div className='bg-gray-800 px-4 py-2 rounded-md'>1ft - 5ft</div>
          <div className='bg-gray-800 px-4 py-2 rounded-md'>
            $50.00 - $350.00
          </div>
        </div>
      </div>

      {/* Grid Layout */}
      <div className='grid grid-cols-4 gap-2 bg-[#1A1A1A] p-4 rounded-md relative'>
        {/* Agent 1 */}
        <div
          className='relative bg-[#222] rounded-md flex items-center justify-center p-4 border border-gray-700 col-span-2'
          style={{ minHeight: "120px" }}
        >
          <div className='absolute top-2 left-2 bg-gray-700 px-2 py-1 rounded text-sm'>
            Agent 1
          </div>
          <div className='absolute bottom-2 left-2 bg-gray-800 px-3 py-2 rounded text-xs'>
            <p>20ft - 25ft</p>
            <p>$500</p>
          </div>
        </div>

        {/* Empty Slot */}
        <div
          className='relative bg-[#222] rounded-md flex items-center justify-center p-4 border-dashed border-gray-600'
          style={{ minHeight: "120px" }}
        >
          <div className='text-gray-500'>+</div>
        </div>

        {/* Agent 2 */}
        <div
          className='relative bg-[#222] rounded-md flex items-center justify-center p-4 border border-gray-700'
          style={{ minHeight: "120px" }}
        >
          <div className='absolute top-2 left-2 bg-gray-700 px-2 py-1 rounded text-sm'>
            Agent 2
          </div>
        </div>

        {/* Agent 3 */}
        <div
          className='relative bg-[#222] rounded-md flex items-center justify-center p-4 border border-gray-700 col-span-2'
          style={{ minHeight: "120px" }}
        >
          <div className='absolute top-2 left-2 bg-gray-700 px-2 py-1 rounded text-sm'>
            Agent 3
          </div>
        </div>

        {/* Empty Slot */}
        <div
          className='relative bg-[#222] rounded-md flex items-center justify-center p-4 border-dashed border-gray-600'
          style={{ minHeight: "120px" }}
        >
          <div className='text-gray-500'>+</div>
        </div>
      </div>

      {/* Footer */}
      <div className='flex justify-between items-center mt-4'>
        <Button variant='ghost' className='bg-gray-800 px-6'>
          Back
        </Button>
        <Button className='bg-blue-600 px-6'>Next</Button>
      </div>
    </div>
  );
};

export default Groupage;
