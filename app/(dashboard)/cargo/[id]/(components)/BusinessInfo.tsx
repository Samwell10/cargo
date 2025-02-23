"use client";
import Image from "next/image";
import React from "react";
import {  differenceInDays } from "date-fns";

interface BusinessInfoProps {
  info: {
    eta: string;
    weight: string;
    route: string;
    total: string;
    volume: string;
    service: string;
  };
}

const BusinessInfo: React.FC<BusinessInfoProps> = ({ info }) => {
 

  const calculateDaysLeft = (arrivalDate: string | Date) => {
    const today = new Date();
    const targetDate = new Date(arrivalDate);
    return differenceInDays(targetDate, today);
  };

  // Example usage:
  // const daysLeft = calculateDaysLeft(data.estimated_arrival_time);
  return (
    <div className='p-4 rounded-[16px] border relative'>
      <h2 className='font-medium text-gray-800'>Business Information</h2>
      <div className='grid grid-cols-4 gap-4 mt-4'>
        <div className='space-y-4'>
          <div>
            <span className='block text-gray-600 text-sm'>
              Estimated Time Arrival
            </span>
            <span className='text-gray-800'>
              {info.eta} ({calculateDaysLeft(info.eta)} days left)
            </span>
          </div>
          <div>
            <span className='block text-gray-600 text-sm'>Total</span>
            <span className='text-gray-800'>{info.total}</span>
          </div>
        </div>
        <div className='space-y-4'>
          <div>
            <span className='block text-gray-600 text-sm'>Weights</span>
            <span className='text-gray-800'>{info.weight}</span>
          </div>
          <div>
            <span className='block text-gray-600 text-sm'>Volume</span>
            <span className='text-gray-800'>{info.volume}</span>
          </div>
        </div>
        <div className='space-y-4'>
          <div>
            <span className='block text-gray-600 text-sm'>Route</span>
            <span className='text-gray-800'>{info.route}</span>
          </div>

          <div>
            <span className='block text-gray-600 text-sm'>Services</span>
            <span className='text-gray-800'>{info.service}</span>
          </div>
        </div>
      </div>

      <div className='absolute right-0 bottom-0'>
        <div className='flex items-center justify-center w-[250px] '>
          <Image
            src='/images/plane.png'
            alt='business'
            className='w-full object-cover'
            width={300}
            height={370}
          />
        </div>
      </div>
    </div>
  );
};

export default BusinessInfo;
