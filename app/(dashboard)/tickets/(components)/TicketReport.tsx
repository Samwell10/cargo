"use client";

import { DataTable } from "@/components/local/table/data-table";
import { ticketColumns } from "@/components/local/table/ticketColumns";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { ITicket } from "@/lib/types";
import { useGetTicketQuery} from "@/redux/appData";
import { Loader2 } from "lucide-react";
import React from "react";

// const dummyTickets: ITicket[] = [
//   {
//     ticket_uid: "TKT123456",
//     name: "Payment Delay",
//     ticket_type: "PAYMENT_ISSUES",
//     status: "New",
//     priority_level: "HIGH",
//     assignee: ["JC", "WS"],
//     created_at: "2024-11-24T09:30:00Z",
//     lastUpdate: "2024-11-24T10:00:00Z",
//     company: "ABC Corp",
//     preferredContactInfo: "Email",
//     languagePreference: "English",
//     documents: undefined, // Assuming no file upload, else replace with `new File([""], "invoice-123.pdf")`
//     description:
//       "Payment delay issue due to processing errors. The user needs immediate resolution.",
//     size: "",
//     price: 0,
//     port_of_loading: "",
//     port_of_destination: "",
//     date_of_loading: new Date(),
//     date_of_arrival: new Date(),
//     agents: "",
//     ticketActivity: [
//       { time: "2024-11-24T09:00:00Z", activity: "User created the issue" },
//       {
//         time: "2024-11-24T11:00:00Z",
//         activity: "User changed priority to High",
//       },
//       {
//         time: "2024-11-23T09:30:00Z",
//         activity: "User marked the payment as safe",
//       },
//     ],
//     upcomingTasks: [
//       { task: "Schedule a payment", dueDate: "2024-11-26T00:00:00Z" },
//       { task: "Confirm payment completion", dueDate: "2024-11-28T00:00:00Z" },
//     ],
//   },
//   {
//     ticket_uid: "TKT123455",
//     name: "Upload Issues",
//     ticket_type: "DOCUMENT_VERIFICATION",
//     status: "In Progress",
//     priority_level: "LOW",
//     assignee: ["HF", "KR", "DS"],
//     created_at: "2024-11-24T09:30:00Z",
//     lastUpdate: "2024-11-24T10:15:00Z",
//     company: "XYZ Ltd",
//     preferredContactInfo: "Phone",
//     languagePreference: "French",
//     documents: undefined,
//     description:
//       "Issues encountered while uploading required verification documents.",
//     size: "",
//     price: 0,
//     port_of_loading: "",
//     port_of_destination: "",
//     date_of_loading: new Date(),
//     date_of_arrival: new Date(),
//     agents: "",
//     ticketActivity: [
//       { time: "2024-11-24T10:00:00Z", activity: "User uploaded new documents" },
//       {
//         time: "2024-11-24T11:30:00Z",
//         activity: "Admin verified document status",
//       },
//       { time: "2024-11-24T12:00:00Z", activity: "Pending further review" },
//     ],
//     upcomingTasks: [
//       { task: "Verify document", dueDate: "2024-11-27T00:00:00Z" },
//     ],
//   },
//   {
//     ticket_uid: "TKT123454",
//     name: "Terms Modification",
//     ticket_type: "SMART_CONTRACT",
//     status: "Completed",
//     priority_level: "MEDIUM",
//     assignee: ["JC"],
//     created_at: "2024-11-24T09:30:00Z",
//     lastUpdate: "2024-11-25T08:00:00Z",
//     company: "SmartChain Solutions",
//     preferredContactInfo: "Email",
//     languagePreference: "Spanish",
//     documents: undefined,
//     description:
//       "Requested modifications to smart contract clauses before deployment.",
//     size: "",
//     price: 0,
//     port_of_loading: "",
//     port_of_destination: "",
//     date_of_loading: new Date(),
//     date_of_arrival: new Date(),
//     agents: "",
//     ticketActivity: [
//       { time: "2024-11-23T09:00:00Z", activity: "User requested modification" },
//       {
//         time: "2024-11-24T03:00:00Z",
//         activity: "Contract modified and approved",
//       },
//       { time: "2024-11-24T06:00:00Z", activity: "Finalized and deployed" },
//     ],
//     upcomingTasks: [
//       { task: "Review contract updates", dueDate: "2024-11-29T00:00:00Z" },
//     ],
//   },
//   {
//     ticket_uid: "TKT123453",
//     name: "Technical Help",
//     ticket_type: "GENERAL_SUPPORT",
//     status: "Completed",
//     priority_level: "MEDIUM",
//     assignee: ["KF"],
//     created_at: "2024-11-24T09:30:00Z",
//     lastUpdate: "2024-11-25T07:45:00Z",
//     company: "Tech Support Hub",
//     preferredContactInfo: "Live Chat",
//     languagePreference: "English",
//     documents: undefined,
//     description:
//       "User requested assistance with setting up API integration for their platform.",
//     size: "",
//     price: 0,
//     port_of_loading: "",
//     port_of_destination: "",
//     date_of_loading: new Date(),
//     date_of_arrival: new Date(),
//     agents: "",
//     ticketActivity: [
//       { time: "2024-11-22T09:30:00Z", activity: "User contacted support" },
//       { time: "2024-11-23T09:30:00Z", activity: "API setup guide sent" },
//       {
//         time: "2024-11-24T09:30:00Z",
//         activity: "User confirmed issue resolution",
//       },
//     ],
//     upcomingTasks: [
//       { task: "Check integration logs", dueDate: "2024-11-30T00:00:00Z" },
//     ],
//   },
// ];


export default function TicketReport() {
  const { isLoading, data } = useGetTicketQuery(undefined);
 
  console.log("tickets", data && data);
  return (
    <div className=''>
      <Tabs defaultValue='ticket' className=''>
        <TabsList className='bg-transparent '>
          {/* <TabsTrigger
            className="data-[state=active]:shadow-none"
            value="active"
          >
            Active Payment
          </TabsTrigger> */}
          <TabsTrigger
            className='data-[state=active]:shadow-none sr-only'
            value='ticket'
          >
            Tickets
          </TabsTrigger>
        </TabsList>
        <Separator />
        {/* <TabsContent value="active">
          <div className=" col-span-12">
            <DataTable
              title={"Active Payment"}
              columns={paymentColumns}
              data={data}
            />{" "}
          </div>
        </TabsContent>
         */}
        <TabsContent value='ticket'>
          <div className=' col-span-12'>
            {isLoading ? (
              <div className="w-full h-40vh flex items-center justify-center">
                <Loader2 className='animate-spin' />
              </div>
            ) : (
              <DataTable
                title={"Ticket"}
                columns={ticketColumns}
                data={data}
              />
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
