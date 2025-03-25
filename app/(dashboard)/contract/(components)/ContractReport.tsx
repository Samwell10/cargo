"use client";

import { DataTable } from "@/components/local/table/data-table";
import { smartContractColumns } from "@/components/local/table/smartContractColumns";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ISmartContract } from "@/lib/types";
import React from "react";
import CustomTemplates from "./CustomTemplates";
import StandardTemplates from "./StandardTemplates";
import ClauseLibrary from "./ClauseLibrary";
import TermsManagement from "./TermsManagement";

// const data: ISmartContract[] = [
//   {
//     id: "ID0808129",
//     parties: "ABC Corp and XYZ Ltd.",
//     status: "Pending Review",
//     milestone: "Initial Payment",
//     document: "LOI.pdf",
//     releaseSchedule: new Date("2024-11-18"),
//   },
//   {
//     id: "ID0808128",
//     parties: "DEF Inc. and GHI LLC",
//     status: "Success",
//     milestone: "Delivery Confirmation",
//     document: "CPA.pdf",
//     releaseSchedule: new Date("2022-05-29"),
//   },
// ];

export default function ContractReport({ data }: { data: any[] }) {
  return (
    <div className=''>
      <Tabs defaultValue='active' className=''>
        <TabsList className='bg-transparent '>
          <TabsTrigger
            className='data-[state=active]:shadow-none'
            value='active'
          >
            Active Contract
          </TabsTrigger>
          <TabsTrigger
            className='data-[state=active]:shadow-none'
            value='template'
          >
            Contract Templates
          </TabsTrigger>
        </TabsList>
        <Separator />
        <TabsContent value='active'>
          <div className='overflow-y-auto h-[520px] col-span-12'>
            <DataTable
              title={"Active Contract"}
              columns={smartContractColumns}
              data={data}
            />{" "}
          </div>
        </TabsContent>
        <TabsContent value='template'>
          <div className='flex flex-col h-[520px]   gap-3'>
            <StandardTemplates />
            {/* <CustomTemplates />
            <ClauseLibrary />
            <TermsManagement /> */}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
