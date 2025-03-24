"use client";
import {
  ChevronRight,
  Loader2,
  Plane,
  Sailboat,
  TrendingDown,
  TrendingUp,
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
import { useGetAllContractsQuery, useGetDashStatsQuery } from "@/redux/appData";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { NewsTicker } from "./(components)/NewsTicker";

export default function Dashboard() {
  const { data, isLoading: isLoadingContracts } =
    useGetAllContractsQuery(undefined);
  const {
    data: stats,
    isLoading: isLoadingStats,
    isError: isErrorStats,
  } = useGetDashStatsQuery(undefined);
console.log("stats", stats);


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
        contract.freight_agent === user.id 
      );
    }
    return false;
  });

   if (isLoadingStats) return 
    <div className="w-full h-90vh flex flex-col items-center justify-center">
      <Loader2 className='animate-spin' />
      <p className="font-satoshi font-[500] text-[16px]">Loading....</p>
    </div>
  ;
   if (isErrorStats || !stats) return <div>Error loading statistics.</div>;

   // Destructure the stats from the response.
   const {
     air_freight,
     sea_freight,
     road_freight,
     active_contracts,
     completed_contracts,
   } = stats.data;
  return (
    <div className="">
      <NewsTicker />
      <div className='grid grid-cols-12 gap-3 mt-[12px] w-full dark:bg-[#1B1B1B] text-black dark:text-white rounded-[16px]'>
        {/* left div */}
        <div className="col-span-12 lg:col-span-6 flex flex-col gap-3">
          {/* Freight Cards */}
          <div className="grid grid-cols-1 gap-3">
            <div className="space-y-2 flex flex-col p-3 border border-[#F1F1F1] rounded-[16px] bg-white dark:bg-[#1F1F1F] dark:border-gray-700 text-black dark:text-white">
              <p className="text-sm">Pending Contract</p>
              <span className="flex items-center gap-2">
                <span className="text-2xl font-satoshi">{active_contracts.count}</span>
                <span
                  className={`p-1 h-5 border flex items-center rounded-[30px] gap-2 ${
                    active_contracts.is_increase
                      ? "bg-green-500/20 dark:bg-green-500/10 text-green-500 border-green-500"
                      : "bg-red-500/20 dark:bg-red-500/10 text-red-500 border-red-500"
                  }`}
                >
                  {active_contracts.is_increase ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <p className="text-xs">{active_contracts.percentage}</p>
                </span>
              </span>
            </div>
            {/* <div className="space-y-2 flex flex-col p-2 border border-[#F1F1F1] rounded-[16px] bg-white dark:bg-[#1F1F1F] dark:border-gray-700 text-black dark:text-white">
              <span className="flex items-center gap-2">
                <span className="border flex items-center justify-center w-8 h-8 bg-secondary dark:bg-gray-700 rounded-[12px]">
                  <Plane className="w-4 h-4 text-black dark:text-white" />
                </span>
                <p className="text-sm font-interDisplay">Air Freight</p>
              </span>
              <span className="text-2xl font-satoshi">{air_freight}</span>
            </div>

            <div className="space-y-2 flex flex-col p-2 border border-[#F1F1F1] rounded-[16px] bg-white dark:bg-[#1F1F1F] dark:border-gray-700  text-black dark:text-white">
              <span className="flex items-center gap-2">
                <span className="border flex items-center justify-center w-8 h-8 bg-secondary dark:bg-gray-700 rounded-[12px]">
                  <Sailboat className="w-4 h-4 text-black dark:text-white" />
                </span>
                <p className="text-sm">Sea Freight</p>
              </span>
              <span className="text-2xl font-satoshi">{sea_freight}</span>
            </div>

            <div className="space-y-2 flex flex-col p-2 border border-[#F1F1F1] rounded-[16px] bg-white dark:bg-[#1F1F1F] dark:border-gray-700 text-black dark:text-white">
              <span className="flex items-center gap-2">
                <span className="border flex items-center justify-center w-8 h-8 bg-secondary dark:bg-gray-700 rounded-[12px]">
                  <TruckIcon className="w-4 h-4 text-black dark:text-white" />
                </span>
                <p className="text-sm">Road Freight</p>
              </span>
              <span className="text-2xl font-satoshi">{road_freight}</span>
            </div> */}
          </div>

          {/* Contract Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2 flex flex-col p-3 border border-[#F1F1F1] rounded-[16px] bg-white dark:bg-[#1F1F1F] dark:border-gray-700 text-black dark:text-white">
              <p className="text-sm">Active Contract</p>
              <span className="flex items-center gap-2">
                <span className="text-2xl font-satoshi">{active_contracts.count}</span>
                <span
                  className={`p-1 h-5 border flex items-center rounded-[30px] gap-2 ${
                    active_contracts.is_increase
                      ? "bg-green-500/20 dark:bg-green-500/10 text-green-500 border-green-500"
                      : "bg-red-500/20 dark:bg-red-500/10 text-red-500 border-red-500"
                  }`}
                >
                  {active_contracts.is_increase ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <p className="text-xs">{active_contracts.percentage}</p>
                </span>
              </span>
            </div>

            <div className="space-y-2 flex flex-col p-3 border border-[#F1F1F1] rounded-[16px] bg-white dark:bg-[#1F1F1F] dark:border-gray-700 text-black dark:text-white">
              <p className="text-sm">Completed Contracts</p>
              <span className="flex items-center gap-2">
                <span className="text-2xl font-satoshi">{completed_contracts.count}</span>
                <span
                  className={`p-1 h-5 border flex items-center rounded-[30px] gap-2 ${
                    completed_contracts.is_increase
                      ? "bg-green-500/20 dark:bg-green-500/10 text-green-500 border-green-500"
                      : "bg-red-500/20 dark:bg-red-500/10 text-red-500 border-red-500"
                  }`}
                >
                  {completed_contracts.is_increase ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <p className="text-xs">{completed_contracts.percentage}</p>
                </span>
              </span>
            </div>
          

                {/* <div className="space-y-2 flex flex-col p-2 border rounded-[12px] bg-white dark:bg-[#1F1F1F] text-black dark:text-white">
                  <p className="text-sm">Active Contract</p>

                  <span className="flex items-center gap-2">
                    <span className="text-2xl font-satoshi">32</span>
                    <span className="p-1 h-5 border flex items-center bg-red-500/20 dark:bg-red-500/10 text-red-500 border-red-500 rounded-[30px] gap-2">
                      <TrendingDown className="w-4 h-4" />
                      <p className="text-xs">12%</p>
                    </span>
                  </span>
                </div>

                <div className="space-y-2 flex flex-col p-2 border rounded-[12px] bg-white dark:bg-[#1F1F1F] text-black dark:text-white">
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
        <div className='col-span-12 lg:col-span-6 flex flex-col gap-3 h-full'>
          {/* <div className="border rounded-[16px] p-2 space-y-6 bg-white dark:bg-[#1F1F1F] text-black dark:text-white">
            <div className="flex justify-between items-center">
              <h2 className="font-satoshi font-semibold">Tickets</h2>
              <Button size="sm" variant={"secondary"}>
                See more <ChevronRight />
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-2 flex flex-col p-2 border rounded-[12px] bg-white dark:bg-[#1F1F1F] text-black dark:text-white">
                <p className="text-sm">New</p>

                <span className="text-2xl font-satoshi">32</span>
              </div>
              <div className="space-y-2 flex flex-col p-2 border rounded-[12px] bg-white dark:bg-[#1F1F1F] text-black dark:text-white">
                <p className="text-sm">In Progress</p>

                <span className="text-2xl font-satoshi">32</span>
              </div>
              <div className="space-y-2 flex flex-col p-2 border rounded-[12px] bg-white dark:bg-[#1F1F1F] text-black dark:text-white">
                <p className="text-sm">Complete</p>

                <span className="text-2xl font-satoshi">32</span>
              </div>
            </div>
          </div> */}

          <div className='h-full border border-[#F1F1F1] rounded-[24px] p-3 bg-white dark:bg-[#1f1f1f] dark:border-gray-700'>
            <CargoDetails />
          </div>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 col-span-12 gap-3'>
          <div className='h-[304px] p-4 bg-white dark:bg-[#1F1F1F] rounded-[24px]  border border-[#F1F1F1] dark:border-gray-700 overflow-y-auto scrollbar-thin scrollbar-thumb-[#161616] scrollbar-track-[#F6F6F6]'>
            <RecentActivity />
          </div>
          <div className='h-[304px] p-4 bg-white dark:bg-[#1F1F1F] rounded-[24px]  border border-[#F1F1F1] dark:border-gray-700 '>
            <PaymentProcessing />
          </div>
        </div>
        <div className='col-span-12 bg-white rounded-[16px]'>
          <DataTable
            title={"Active Contract"}
            columns={smartContractColumns}
            data={filteredContracts}
          />
        </div>
        
      </div>
    </div>
  );
}
