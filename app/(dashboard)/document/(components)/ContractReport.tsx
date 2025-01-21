"use client";

import { DataTable } from "@/components/local/table/data-table";
import { smartContractColumns } from "@/components/local/table/smartContractColumns";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ISmartContract } from "@/lib/types";
import { ListFilter, Upload } from "lucide-react";
import Image from "next/image";
import React from "react";

const data: ISmartContract[] = [
  {
    id: "ID0808129",
    parties: "ABC Corp and XYZ Ltd.",
    status: "Pending Review",
    milestone: "Initial Payment",
    document: "LOI.pdf",
    releaseSchedule: new Date("2024-11-18"),
  },
  {
    id: "ID0808128",
    parties: "DEF Inc. and GHI LLC",
    status: "Success",
    milestone: "Delivery Confirmation",
    document: "CPA.pdf",
    releaseSchedule: new Date("2022-05-29"),
  },
];

const history = [
  {
    company: "Biffco Enterprises Ltd.",
    status: "In Progress",
    amount: "$645 USD",
    date: "21 Desember, 2024",
    time: "02:40 AM",
  },
  {
    company: "Barone LLC.",
    status: "Completed",
    amount: "$745 USD",
    date: "21 Desember, 2024",
    time: "02:40 AM",
  },
  {
    company: "Acme Co.",
    status: "Completed",
    amount: "$745 USD",
    date: "21 Desember, 2024",
    time: "02:40 AM",
  },
  {
    company: "Big Kahuna Burger Ltd.",
    status: "Completed",
    amount: "$745 USD",
    date: "21 Desember, 2024",
    time: "02:40 AM",
  },
];

export default function ContractReport() {
  return (
    <div className="">
      <Tabs defaultValue="active" className="">
        <TabsList className="bg-transparent ">
          <TabsTrigger
            className="data-[state=active]:shadow-none"
            value="active"
          >
            Active Contract
          </TabsTrigger>
          <TabsTrigger
            className="data-[state=active]:shadow-none"
            value="template"
          >
            Contract Templates
          </TabsTrigger>
        </TabsList>
        <Separator />
        <TabsContent value="active">
          <div className=" col-span-12">
            <DataTable
              title={"Active Contract"}
              columns={smartContractColumns}
              data={data}
            />{" "}
          </div>
        </TabsContent>
        <TabsContent value="template">
          <div className="border rounded-[16px] p-2 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="font-satoshi font-semibold">Contract Templates</h2>

              <div className="flex items-center gap-2">
                <Button variant={"secondary"} size="sm">
                  <ListFilter className="" /> Filter
                </Button>

                <Button size={"sm"}>
                  <Upload className="mr-1" /> Export
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {history.map((item, index) => {
                const statusColor =
                  item.status === "In Progress"
                    ? "status_blue"
                    : "status_green";

                return (
                  <div
                    key={index}
                    className="border p-2 rounded-[16px] flex justify-between items-center"
                  >
                    {/* Company Info */}
                    <div className="flex flex-col gap-2">
                      <p className="font-semibold">{item.company}</p>
                      <p className="text-sm text-[#191919]">
                        {item.date} {item.time}
                      </p>
                    </div>

                    {/* Status and Amount */}
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-2 rounded-[16px] border p-1">
                        <Image
                          src={`/images/${statusColor}.png`}
                          width={10}
                          height={10}
                          alt=""
                          className=""
                        />
                        {item.status}
                      </span>
                      <p className="font-semibold">{item.amount}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
