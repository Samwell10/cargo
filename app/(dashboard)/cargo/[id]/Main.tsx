"use client";
import React from "react";
import Documents from "./(components)/Document";
import Milestone from "./(components)/Milestone";
import ReleaseTrigger from "./(components)/ReleaseTrigger";
import BusinessInfo from "./(components)/BusinessInfo";
import { MessageCircle, PhoneCall, Plus, Truck, VideoIcon } from "lucide-react";
import { useGetCargoDetailsQuery } from "@/redux/appData";
import Link from "next/link";
import UpdateCargo from "./(components)/UpdateCargo";
import { Button } from "@/components/ui/button";

const Main = ({ id }: { id: string }) => {
  const [open, setOpen] = React.useState(false);

  // Fetch cargo details by id.
  const { data, isLoading } = useGetCargoDetailsQuery(id);
  const cargo = data;

  if (isLoading) return <div>Loading...</div>;
  if (!cargo) return <div>No Cargo Data</div>;

  // Map cargo data to business info
  const businessInfo = {
    eta: cargo.estimated_arrival_time
      ? new Date(cargo.estimated_arrival_time).toLocaleDateString()
      : "N/A",
    weight: cargo.weight || "To Be Updated",
    route: cargo.route || "To Be Updated",
    total:
      cargo.total_items !== undefined
        ? `${cargo.total_items} items`
        : "0 items",
    volume: cargo.volume || "To Be Updated",
    service: cargo.services || "To Be Updated",
  };

  // Header information using cargo details.
  const headerBusinessName =
    cargo.client_data?.business_name || "Unknown Business";
  const contractNumber = cargo.contract || "N/A";
  const cargoStatus = cargo.cargo_status || "Status Unknown";

  // Use the status_timeline if available, else fallback to sample milestones.
  const milestones =
    cargo.status_timeline && cargo.status_timeline.length > 0
      ? cargo.status_timeline
      : [
          {
            date: "23 Nov",
            time: "9:00 AM",
            title: "Contract Signed",
            completed: true,
          },
          {
            date: "23 Nov",
            time: "9:00 AM",
            title: "Goods Shipped",
            completed: true,
          },
          {
            date: "24 Nov",
            time: "9:00 AM",
            title: "Shipped",
            location: "3605 Parker Rd.",
            completed: true,
          },
          {
            date: "Today",
            time: "9:00 AM",
            title: "On Transit",
            location: "775 Rolling Green Rd.",
            completed: false,
          },
        ];

  // Release triggers can be adjusted as needed; here we use cargo_status.
  const releaseTriggers = {
    status: cargoStatus,
    triggers: [
      { title: "Goods Delivered", status: "Not Met", time: "1 hour ago" },
      {
        title: "Quality Inspection Passed",
        status: "Not Met",
        time: "2 min ago",
      },
    ],
  };

  // Documents: if a document exists on the cargo, display it.
  const documents = cargo.document
    ? [
        {
          name: cargo.document.split("/").pop(),
          link: cargo.document,
        },
      ]
    : [{ name: "No Document", link: "#" }];

  return (
    <div className='col-span-12 flex flex-col space-y-3 w-full bg-white dark:bg-gray-800 text-black dark:text-white rounded-[16px] p-2'>
      <div className='flex items-center justify-end w-full'>
        <Button onClick={() => setOpen(!open)} size={"sm"}>
          <Plus className='mr-2' />
          Update Cargo
        </Button>
      </div>

      {/* Header Section */}
      <div className='col-span-12 flex items-center gap-3'>
        <span className='font-satoshi text-xl'>{headerBusinessName}</span>
        <span className='text-[#9a9a9a]'>#{contractNumber}</span>
        <span className='flex items-center gap-2 border rounded-[16px] p-1'>
          {cargoStatus} <Truck className='w-4 h-4' />
        </span>
      </div>

      {/* Contact/Info Section */}
      <div className='col-span-12 border rounded-[16px] p-4 flex justify-between items-center'>
        <div className='flex items-center gap-2'>
          {/* Create initials from the business name */}
          <span className='rounded-full p-2 w-8 h-8 bg-secondary text-center flex items-center justify-center'>
            {headerBusinessName
              .split(" ")
              .map((word) => word[0])
              .join("")
              .slice(0, 2)}
          </span>
          <h2 className=''>{headerBusinessName}</h2>
        </div>
        <div className='flex items-center gap-2'>
          <span className='rounded-full p-2 w-10 h-10 bg-secondary flex items-center justify-center'>
            <PhoneCall className='text-[#9a9a9a] w-5 h-5' />
          </span>
          <span className='rounded-full p-2 w-10 h-10 bg-secondary flex items-center justify-center'>
            <VideoIcon className='text-[#9a9a9a] w-5 h-5' />
          </span>
        </div>
      </div>

      {/* Business Info Section */}
      <div className='col-span-12'>
        <BusinessInfo info={businessInfo} />
      </div>

      <div className='col-span-12 grid grid-cols-12 gap-4'>
        {/* Milestones Section */}
        <div className='col-span-6'>
          <Milestone cargoStatus={cargo.cargo_status} />
        </div>

        {/* Documents and Release Triggers Section */}
        <div className='col-span-6 space-y-4'>
          <Documents documents={documents} />
          <ReleaseTrigger
            status={releaseTriggers.status}
            triggers={releaseTriggers.triggers}
          />
        </div>
      </div>

      {/* Update Cargo Modal */}
      <UpdateCargo data={cargo} open={open} setOpen={setOpen} />
    </div>
  );
};

export default Main;
