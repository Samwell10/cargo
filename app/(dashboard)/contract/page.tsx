"use client";
import { Button } from "@/components/ui/button";
import { Loader2, Plus } from "lucide-react";
import React from "react";
import ContractReport from "./(components)/ContractReport";
import {
  useCreateContractMutation,
  useGetAllContractsQuery,
} from "@/redux/appData";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { useRouter } from "next/navigation";
import LoaderDialog from "@/components/local/LoaderDialog";

export default function Contract() {
  const userId = useSelector((state: RootState) => state.user.id);
  const router = useRouter();
  const [createContract, { isLoading }] = useCreateContractMutation();
  const { data, isLoading: isLoadingContracts } =
    useGetAllContractsQuery(undefined);
    console.log("f", data && data)
  const contracts = data ? data.data : [];

  const handleCreateContract = async () => {
    try {
      const credentials = {
        client: userId,

        status: "DRAFT",
      };
      const response = await createContract(credentials).unwrap();
console.log(response)
      if (response?.data?.uid) {
        router.push(`/contract/contract-creation/${response.data.uid}`);
      }
    } catch (error) {
      console.error("Error creating contract:", error);
    }
  };

  return (
    <>
      {" "}
      <LoaderDialog isLoading={isLoading} />
      <div className='col-span-12 flex flex-col space-y-3 w-full bg-white dark:bg-gray-800 text-black dark:text-white rounded-[16px] p-2'>
        <div className='flex items-center justify-between'>
          <h2 className='text-xl lg:text-2xl font-medium font-satoshi'>
            Contract
          </h2>
          <Button size='sm' onClick={handleCreateContract} disabled={isLoading}>
            <Plus className='mr-2' />
            New Contract
            {/* {isLoading ? "Creating..." : "New Contract"} */}
          </Button>
        </div>

        <div className='border rounded-[16px] p-3 flex items-center justify-between'>
          <div className='flex flex-col gap-2'>
            <p>
              <span className='font-semibold'>cargopaid</span> simplifies,
              verifies, and accelerates global freight transactions.
            </p>
            <p className='text-[#888888] font-semibold font-satoshi'>
              Try our payment now.
            </p>
          </div>
          <p className='underline font-semibold font-satoshi'>Dismiss</p>
        </div>
        {isLoadingContracts ? (
          <Loader2 className='animate-spin' />
        ) : (
          <ContractReport data={contracts} />
        )}
      </div>
    </>
  );
}
