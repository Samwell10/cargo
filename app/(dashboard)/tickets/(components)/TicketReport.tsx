"use client";

import { DataTable } from "@/components/local/table/data-table";
import { ticketColumns } from "@/components/local/table/ticketColumns";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ITicket } from "@/lib/types";
import { Loader2 } from "lucide-react";
import React from "react";

const dummyTickets: ITicket[] = [
  {
    ticketID: "TKT123456",
    subject: "Payment Delay",
    type: "Payment Issues",
    status: "New",
    priority: "HIGH",
    assignee: ["JC", "WS"],
    creationTime: "2024-11-24 09:30 AM",
    lastUpdate: "2024-11-24 10:00 AM",
    company: "ABC Corp",
    preferredContactInfo: "Email",
    languagePreference: "English",
    document: "invoice-123.pdf",
    description:
      "Payment delay issue due to processing errors. The user needs immediate resolution.",
    ticketActivity: [
      { time: "9:00 AM", activity: "User created the issue" },
      { time: "11:00 AM", activity: "User changed priority to High" },
      { time: "1 day ago", activity: "User marked the payment as safe" },
    ],
    upcomingTasks: [
      { task: "Schedule a payment", dueDate: "26 Nov 2024" },
      { task: "Confirm payment completion", dueDate: "28 Nov 2024" },
    ],
  },
  {
    ticketID: "TKT123455",
    subject: "Upload Issues",
    type: "Document Verification",
    status: "In Progress",
    priority: "LOW",
    assignee: ["HF", "KR", "DS"],
    creationTime: "2024-11-24 09:30 AM",
    lastUpdate: "2024-11-24 10:15 AM",
    company: "XYZ Ltd",
    preferredContactInfo: "Phone",
    languagePreference: "French",
    document: "verification-doc.pdf",
    description:
      "Issues encountered while uploading required verification documents.",
    ticketActivity: [
      { time: "10:00 AM", activity: "User uploaded new documents" },
      { time: "11:30 AM", activity: "Admin verified document status" },
      { time: "2 hours ago", activity: "Pending further review" },
    ],
    upcomingTasks: [{ task: "Verify document", dueDate: "27 Nov 2024" }],
  },
  {
    ticketID: "TKT123454",
    subject: "Terms Modification",
    type: "Smart Contract",
    status: "Completed",
    priority: "MEDIUM",
    assignee: ["JC"],
    creationTime: "2024-11-24 09:30 AM",
    lastUpdate: "2024-11-25 08:00 AM",
    company: "SmartChain Solutions",
    preferredContactInfo: "Email",
    languagePreference: "Spanish",
    document: "contract-modification.pdf",
    description:
      "Requested modifications to smart contract clauses before deployment.",
    ticketActivity: [
      { time: "1 day ago", activity: "User requested modification" },
      { time: "5 hours ago", activity: "Contract modified and approved" },
      { time: "2 hours ago", activity: "Finalized and deployed" },
    ],
    upcomingTasks: [
      { task: "Review contract updates", dueDate: "29 Nov 2024" },
    ],
  },
  {
    ticketID: "TKT123453",
    subject: "Technical Help",
    type: "General Support",
    status: "Completed",
    priority: "MEDIUM",
    assignee: ["KF"],
    creationTime: "2024-11-24 09:30 AM",
    lastUpdate: "2024-11-25 07:45 AM",
    company: "Tech Support Hub",
    preferredContactInfo: "Live Chat",
    languagePreference: "English",
    document: "support-log.pdf",
    description:
      "User requested assistance with setting up API integration for their platform.",
    ticketActivity: [
      { time: "3 days ago", activity: "User contacted support" },
      { time: "2 days ago", activity: "API setup guide sent" },
      { time: "1 day ago", activity: "User confirmed issue resolution" },
    ],
    upcomingTasks: [{ task: "Check integration logs", dueDate: "30 Nov 2024" }],
  },
];

export default function TicketReport() {
  const isLoading = false;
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
              <Loader2 className='animate-spin' />
            ) : (
              <DataTable
                title={"Ticket"}
                columns={ticketColumns}
                data={dummyTickets}
              />
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
