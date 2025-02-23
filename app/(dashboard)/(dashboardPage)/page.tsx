"use client";
import {
  ChevronRight,
  Plane,
  Sailboat,
  TrendingDown,
  TruckIcon,
} from "lucide-react";
import React from "react";
import RecentActivity from "./(components)/RecentActivities";
import { Button } from "@/components/ui/button";
import CargoDetails from "./(components)/CargoDetails";
import PaymentProcessing from "./(components)/PaymentProcessing";
import { DataTable } from "@/components/local/table/data-table";
import { smartContractColumns } from "@/components/local/table/smartContractColumns";
import { ISmartContract } from "@/lib/types";
import { useGetAllContractsQuery } from "@/redux/appData";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

export default function Dashboard() {
  const { data, isLoading: isLoadingContracts } =
    useGetAllContractsQuery(undefined);
  const user = useSelector((state: RootState) => state.user);

  console.log("f", data && data);
  const contracts = data ? data : [];

  const filteredContracts = contracts.filter((contract: any) => {
    if (user.role === "CLIENT") {
      // Return contracts where the client's id matches the logged-in user
      return contract.client_data && contract.client === user.id;
    } else if (user.role === "AGENT") {
      // Return contracts where the status is SIGNED_BY_CLIENT
     return (
       contract.freight_agent === user.id &&
       (contract.status !== "DRAFT" || contract.status !== "PENDING")
     );
    }
    return false;
  });
  return (
    <>
      <div className='grid grid-cols-12 gap-3 w-full bg-white dark:bg-gray-800 text-black dark:text-white rounded-[16px] p-2'>
        {/* left div */}
        <div className='col-span-12 lg:col-span-6 flex flex-col gap-3'>
          <div className='grid grid-cols-3 gap-3'>
            <div className='space-y-2 flex flex-col p-2 border rounded-[12px] bg-white dark:bg-gray-800 text-black dark:text-white'>
              <span className='flex items-center gap-2'>
                <span className='border flex items-center justify-center w-8 h-8 bg-secondary dark:bg-gray-700 rounded-[12px]'>
                  <Plane className='w-4 h-4 text-black dark:text-white' />
                </span>
                <p className='text-sm'>Air Freight</p>
              </span>
              <span className='text-2xl font-satoshi'>320</span>
            </div>

            <div className='space-y-2 flex flex-col p-2 border rounded-[12px] bg-white dark:bg-gray-800 text-black dark:text-white'>
              <span className='flex items-center gap-2'>
                <span className='border flex items-center justify-center w-8 h-8 bg-secondary dark:bg-gray-700 rounded-[12px]'>
                  <Sailboat className='w-4 h-4 text-black dark:text-white' />
                </span>
                <p className='text-sm'>Sea Freight</p>
              </span>
              <span className='text-2xl font-satoshi'>320</span>
            </div>

            <div className='space-y-2 flex flex-col p-2 border rounded-[12px] bg-white dark:bg-gray-800 text-black dark:text-white'>
              <span className='flex items-center gap-2'>
                <span className='border flex items-center justify-center w-8 h-8 bg-secondary dark:bg-gray-700 rounded-[12px]'>
                  <TruckIcon className='w-4 h-4 text-black dark:text-white' />
                </span>
                <p className='text-sm'>Road Freight</p>
              </span>
              <span className='text-2xl font-satoshi'>320</span>
            </div>
          </div>

          <div className='grid grid-cols-2 gap-3'>
            <div className='space-y-2 flex flex-col p-2 border rounded-[12px] bg-white dark:bg-gray-800 text-black dark:text-white'>
              <p className='text-sm'>Active Contract</p>

              <span className='flex items-center gap-2'>
                <span className='text-2xl font-satoshi'>32</span>
                <span className='p-1 h-5 border flex items-center bg-red-500/20 dark:bg-red-500/10 text-red-500 border-red-500 rounded-[30px] gap-2'>
                  <TrendingDown className='w-4 h-4' />
                  <p className='text-xs'>12%</p>
                </span>
              </span>
            </div>

            <div className='space-y-2 flex flex-col p-2 border rounded-[12px] bg-white dark:bg-gray-800 text-black dark:text-white'>
              <p className='text-sm'>Active Contract</p>

              <span className='flex items-center gap-2'>
                <span className='text-2xl font-satoshi'>32</span>
                <span className='p-1 h-5 border flex items-center bg-red-500/20 dark:bg-red-500/10 text-red-500 border-red-500 rounded-[30px] gap-2'>
                  <TrendingDown className='w-4 h-4' />
                  <p className='text-xs'>12%</p>
                </span>
              </span>
            </div>

            {/* <div className="space-y-2 flex flex-col p-2 border rounded-[12px] bg-white dark:bg-gray-800 text-black dark:text-white">
              <p className="text-sm">Active Contract</p>

              <span className="flex items-center gap-2">
                <span className="text-2xl font-satoshi">32</span>
                <span className="p-1 h-5 border flex items-center bg-red-500/20 dark:bg-red-500/10 text-red-500 border-red-500 rounded-[30px] gap-2">
                  <TrendingDown className="w-4 h-4" />
                  <p className="text-xs">12%</p>
                </span>
              </span>
            </div>

            <div className="space-y-2 flex flex-col p-2 border rounded-[12px] bg-white dark:bg-gray-800 text-black dark:text-white">
              <p className="text-sm">Active Contract</p>

              <span className="flex items-center gap-2">
                <span className="text-2xl font-satoshi">32</span>
                <span className="p-1 h-5 border flex items-center bg-red-500/20 dark:bg-red-500/10 text-red-500 border-red-500 rounded-[30px] gap-2">
                  <TrendingDown className="w-4 h-4" />
                  <p className="text-xs">12%</p>
                </span>
              </span>
            </div> */}
          </div>

          {/* <div className="grid">
            <RecentActivity />
          </div> */}
        </div>

        {/* right div */}
        <div className='col-span-12 lg:col-span-6 flex flex-col gap-3'>
          {/* <div className="border rounded-[16px] p-2 space-y-6 bg-white dark:bg-gray-800 text-black dark:text-white">
            <div className="flex justify-between items-center">
              <h2 className="font-satoshi font-semibold">Tickets</h2>
              <Button size="sm" variant={"secondary"}>
                See more <ChevronRight />
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-2 flex flex-col p-2 border rounded-[12px] bg-white dark:bg-gray-800 text-black dark:text-white">
                <p className="text-sm">New</p>

                <span className="text-2xl font-satoshi">32</span>
              </div>
              <div className="space-y-2 flex flex-col p-2 border rounded-[12px] bg-white dark:bg-gray-800 text-black dark:text-white">
                <p className="text-sm">In Progress</p>

                <span className="text-2xl font-satoshi">32</span>
              </div>
              <div className="space-y-2 flex flex-col p-2 border rounded-[12px] bg-white dark:bg-gray-800 text-black dark:text-white">
                <p className="text-sm">Complete</p>

                <span className="text-2xl font-satoshi">32</span>
              </div>
            </div>
          </div> */}

          <div className=''>
            <CargoDetails />
          </div>
        </div>

        <div className='col-span-12'>
          <DataTable
            title={"Active Contract"}
            columns={smartContractColumns}
            data={filteredContracts}
          />
        </div>
        <div className='grid grid-cols-2 col-span-12 gap-3'>
          <div className=''>
            <RecentActivity />
          </div>
          <div className=''>
            <PaymentProcessing />
          </div>
        </div>
      </div>
    </>
  );
}
