import React, { useState } from "react";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Truck,
  CheckCircle,
  Box,
  AlertCircle,
} from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { useGetAllCargoQuery } from "@/redux/appData";
import { format, differenceInDays } from "date-fns";

export default function CargoDetails() {
  const { data, isLoading, isError } = useGetAllCargoQuery(undefined);
  const user = useSelector((state: RootState) => state.user);

  // Filter cargos based on the logged-in user's role.
  const cargos = data ? data : [];
  const filteredCargos = cargos.filter((cargo: any) => {
    if (user.role === "CLIENT") {
      return cargo.client_data && cargo.client === user.id;
    } else if (user.role === "AGENT") {
      return cargo.agent === user.id;
    }
    return false;
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  if (isLoading) return <div>Loading...</div>;
  if (isError || filteredCargos.length === 0) return <div>No cargo found.</div>;

  // Get the currently selected cargo.
  const cargo = filteredCargos[currentIndex];

  // Format the estimated delivery date and calculate days left.
  const deliveryDate = cargo.estimated_arrival_time
    ? format(new Date(cargo.estimated_arrival_time), "dd MMM, yyyy")
    : "N/A";
  const daysLeft = cargo.estimated_arrival_time
    ? differenceInDays(new Date(cargo.estimated_arrival_time), new Date())
    : 0;

  // Mapping for cargo_status with label, background color, and icon.
  const statusMap: Record<
    string,
    { label: string; bg: string; icon: JSX.Element }
  > = {
    CONTRACT_SIGNED: {
      label: "Contract Signed",
      bg: "bg-gray-500",
      icon: <CheckCircle className='w-4 h-4 text-[#161616] dark:text-white' />,
    },
    GOODS_PACKAGED: {
      label: "Goods Packaged",
      bg: "bg-yellow-500",
      icon: <Box className='w-4 h-4 text-[#161616] dark:text-white' />,
    },
    SHIPPED: {
      label: "Shipped",
      bg: "bg-blue-500",
      icon: <Truck className='w-4 h-4 text-[#161616] dark:text-white' />,
    },
    ON_TRANSIT: {
      label: "On Transit",
      bg: "bg-indigo-500",
      icon: <Truck className='w-4 h-4 text-[#161616] dark:text-white' />,
    },
    DELIVERED: {
      label: "Delivered",
      bg: "bg-green-500",
      icon: <Truck className='w-4 h-4 text-[#161616] dark:text-white' />,
    },
    CANCELLED: {
      label: "Cancelled",
      bg: "bg-red-500",
      icon: <AlertCircle className='w-4 h-4 text-[#161616] dark:text-white' />,
    },
  };

  // Get status details from mapping. Default to a generic truck icon if not found.
  const cargoStatus = cargo.cargo_status;
  const statusData = statusMap[cargoStatus] || {
    label: cargoStatus,
    bg: "bg-gray-500",
    icon: <Truck className='w-4 h-4 text-[#161616] dark:text-white' />,
  };

  return (
    <div className="h-full space-y-4  bg-bottom bg-no-repeat bg-cover">
      {/* Header */}
      <div className='flex justify-between items-center'>
        <div className="flex items-center gap-4">
          <h2 className='text-sm font-medium text-gray-600 dark:text-gray-300'>
            Cargo ID{" "}
            <span className='font-semibold text-black dark:text-white'>
              #{cargo.contract}
            </span>
          </h2>
          <span
            className={`h-7 text-xs bg-[#FAFAFA] dark:bg-gray-500 text-[#161616] border border-[#EAECF0] px-2 py-0.5 rounded-full flex items-center gap-1`}
          >
            {statusData.label} {statusData.icon}
          </span>
        </div>
        <div className='flex items-center gap-2'>
         
          <button
            onClick={() => {
              if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
            }}
            disabled={currentIndex === 0}
            className='p-2 w-7 h-7 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-[#1F1F1F] dark:hover:bg-gray-600 transition disabled:opacity-50'
            aria-label='Previous'
          >
            <ChevronLeft className='text-gray-500 dark:text-gray-300' />
          </button>
          <button
            onClick={() => {
              if (currentIndex < filteredCargos.length - 1)
                setCurrentIndex(currentIndex + 1);
            }}
            disabled={currentIndex === filteredCargos.length - 1}
            className='p-2 w-7 h-7 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-[#1F1F1F] dark:hover:bg-gray-600 transition disabled:opacity-50'
            aria-label='Next'
          >
            <ChevronRight className='text-gray-500 dark:text-gray-300' />
          </button>
        </div>
      </div>

      {/* Details */}
      <div className='space-y-3'>
        <div className='flex items-center gap-4'>
          <div className='w-[48px] h-[48px] flex items-center justify-center bg-[#FAFAFA] border border-[#EAECF0] dark:bg-[#242424] rounded-lg'>
            <MapPin className='w-5 h-5 text-gray-500 dark:text-gray-400' />
          </div>
          <div>
            <h3 className='text-sm text-gray-500 dark:text-gray-400'>Route</h3>
            <p className='text-sm font-medium text-black dark:text-white'>
              {cargo.route || "N/A"}
            </p>
          </div>
        </div>
        <div className='flex items-center gap-4'>
          <div className='w-[48px] h-[48px] flex items-center justify-center bg-[#FAFAFA] border border-[#EAECF0] dark:bg-[#242424] rounded-lg'>
            <Calendar className='w-5 h-5 text-gray-500 dark:text-gray-400' />
          </div>
          <div>
            <h3 className='text-sm text-gray-500 dark:text-gray-400'>
              Estimated Delivery Date
            </h3>
            <p className='text-sm font-medium text-black dark:text-white'>
              {deliveryDate} ({daysLeft} Days)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
