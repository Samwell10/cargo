"use client";
import { DataTable } from "@/components/local/table/data-table";
import { cargoColumns } from "@/components/local/table/cargoColumns";
import { useGetAllCargoQuery } from "@/redux/appData";
import { RootState } from "@/redux/store";
import { Loader2 } from "lucide-react";
import React from "react";
import { useSelector } from "react-redux";



function Cargo() {
  const { data, isLoading, isError } = useGetAllCargoQuery(undefined);
  //   console.log(data && data);

  const user = useSelector((state: RootState) => state.user);

  // Filter contracts based on user role

  const cargos = data ? data : [];

  const filteredCargos = cargos.filter((cargo: any) => {
    if (user.role === "CLIENT") {
      // Return contracts where the client's id matches the logged-in user
      return cargo.client_data && cargo.client === user.id;
    } else if (user.role === "AGENT") {
      // Return contracts where the status is SIGNED_BY_CLIENT
      return cargo.agent === user.id;
    }
    return false;
  });

  console.log("filteredCargos", filteredCargos);

  return (
    <div className='min-h-screen col-span-12 flex flex-col space-y-3 w-full bg-white dark:bg-[#1b1b1b] text-black dark:text-white rounded-[16px] p-2'>
      {isLoading ? (
        <Loader2 className='animate-spin' />
      ) : (
        <DataTable
          title={"Cargo"}
          columns={cargoColumns}
          data={filteredCargos}
        />
      )}
    </div>
  );
}

export default Cargo;
