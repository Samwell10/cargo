import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import React from "react";
import ContractReport from "./(components)/ContractReport";
import Link from "next/link";

export default function Contract() {
  return (
    <div className="col-span-12 flex flex-col space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xl lg:text-2xl font-medium font-satoshi">
          Contract
        </h2>
        <Link href="/contract/contract-creation">
          <Button size={"sm"}>
            <Plus className="mr-2" />
            New Contract
          </Button>
        </Link>
      </div>

      <div className="border rounded-[16px] p-3 flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <p className="">
            <span className="font-semibold">cargopaid</span> simplifies,
            verifies, and accelerates global freight transactions.
          </p>
          <p className="text-[#888888] font-semibold font-satoshi">
            Try our payment now.
          </p>
        </div>
        <p className="underline font-semibold font-satoshi">Dismiss</p>
      </div>

      <ContractReport />
    </div>
  );
}
