// "use client";
// import ErrorMessage from "@/components/local/errorMessage";
// import { Button } from "@/components/ui/button";
// import { DialogTitle } from "@/components/ui/dialog";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";
// import {
//   Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Sheet,
//   SheetClose,
//   SheetContent,
//   SheetDescription,
//   SheetFooter,
//   SheetHeader,
//   SheetTitle,
// } from "@/components/ui/sheet";
// import { Textarea } from "@/components/ui/textarea";
// import { ITicket } from "@/lib/types";
// import { ticketSchema } from "@/lib/zodSchema";
// import { zodResolver } from "@hookform/resolvers/zod";
// import {
//   ChevronDown,
//   ChevronUp,
//   File,
//   Loader2,
//   Maximize2,
//   Minimize2,
//   Upload,
//   X,
// } from "lucide-react";
// import Link from "next/link";
// import { useState } from "react";
// import { useForm } from "react-hook-form";
// import { z } from "zod";

// export default function ViewTicket({
//   open,
//   setOpen,
//   ticket,
// }: {
//   open: boolean;
//   setOpen: (open: boolean) => void;
//   ticket: ITicket;
// }) {
//   const [globalError, setGlobalError] = useState<string>("");
//   const [uploadedFile, setUploadedFile] = useState<File | null>(null);
//   const [termsAccepted, setTermsAccepted] = useState<boolean>(false);
//   const [screen, setScreen] = useState(false);
//   const isLoadingRegister = false;

//   //   login,
//   //   {
//   //     isLoading: isLoadingLogin,
//   //     isSuccess: isSuccessLogin,
//   //     isError: isErrorLogin,
//   //     error: errorLogin,
//   //   },
//   // ] = useLoginMutation();

//   const form = useForm<z.infer<typeof ticketSchema>>({
//     resolver: zodResolver(ticketSchema),
//     defaultValues: {
//       name: "",
//       email: "",
//       amount: 0,
//       address: "",
//       currency: "",
//       purpose: "",
//       document: undefined,
//     },
//   });

//   const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (e.target.files && e.target.files[0]) {
//       const file = e.target.files[0];
//       setUploadedFile(file);
//     }
//   };

//   const onSubmit = async (values: z.infer<typeof ticketSchema>) => {
//     setGlobalError("");
//     try {
//       console.log(values);

//       // await login(credentials);
//     } catch (error) {
//       // toast.error("An unexpected error occurred.");
//       setGlobalError("An unexpected error occurred.");
//       console.error("An error occurred:", error);
//     }
//   };

//   // React.useEffect(() => {
//   //   if (isSuccessLogin) {
//   //     toast.success(`Login Successful`, {
//   //       position: "top-center",
//   //     });
//   //   } else if (isErrorLogin) {
//   //     if ("data" in errorLogin && typeof errorLogin.data === "object") {
//   //       const errorMessage = (errorLogin.data as { message?: string })?.message;
//   //       setGlobalError(errorMessage || "Login failed.");
//   //       toast.error(errorMessage || "Login failed.", {
//   //         position: "top-center",
//   //       });
//   //     } else {
//   //       setGlobalError("An unexpected error occurred.");
//   //       toast.error("An unexpected error occurred.", {
//   //         position: "top-center",
//   //       });
//   //     }
//   //   }
//   // }, [isSuccessLogin, isErrorLogin, errorLogin, router]);

//   console.log(ticket)

//   return (
//     <Sheet open={open} onOpenChange={setOpen}>
//       <SheetContent
//         className={`${
//           screen ? "w-3/4" : "w-1/2"
//         } rounded-[16px] overflow-hidden h-[87vh] flex flex-col`}
//       >
//         {/* Fixed Header */}
//         <div className='sticky top-0 flex items-center justify-between bg-white dark:bg-[#111] text-black dark:text-white p-3 border-b border-gray-300 dark:border-gray-700'>
//           {/* Left Section: Ticket ID & Expand/Collapse */}
//           <DialogTitle className='sr-only'>h</DialogTitle>
//           <div className='flex items-center gap-2'>
//             <span className='text-lg font-semibold'>#TKT123456</span>
//             <button className='p-1 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700'>
//               <ChevronDown size={16} className='text-black dark:text-white' />
//             </button>
//             <button className='p-1 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700'>
//               <ChevronUp size={16} className='text-black dark:text-white' />
//             </button>
//             <span className='text-sm text-gray-600 dark:text-gray-400'>
//               1 / 3
//             </span>
//           </div>

//           {/* Right Section: Fullscreen & Close */}
//           <div className='flex items-center gap-2'>
//             <button
//               onClick={() => setScreen(!screen)}
//               className='p-1 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700'
//             >
//               {screen ? (
//                 <Minimize2 size={16} className='text-black dark:text-white' />
//               ) : (
//                 <Maximize2 size={16} className='text-black dark:text-white' />
//               )}
//             </button>
//             <button
//               onClick={() => setOpen(!open)}
//               className='p-1 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700'
//             >
//               <X size={16} className='text-black dark:text-white' />
//             </button>
//           </div>
//         </div>

//         {/* Scrollable Content */}
//         <div className='flex-1 overflow-y-auto p-3'>
//           {globalError && <ErrorMessage error={globalError} />}

//           <Form {...form}>
//             <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
//               {/* Input Fields */}
//               <div className='flex md:flex-row flex-col items-center w-full gap-3'>
//                 <FormField
//                   control={form.control}
//                   name='name'
//                   render={({ field }) => (
//                     <FormItem className='w-full'>
//                       <FormLabel className='font-semibold text-base'>
//                         Recipient Name
//                       </FormLabel>
//                       <FormControl>
//                         <Input
//                           type='text'
//                           placeholder='Name'
//                           autoComplete='off'
//                           {...field}
//                         />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 />
//                 <FormField
//                   control={form.control}
//                   name='email'
//                   render={({ field }) => (
//                     <FormItem className='w-full'>
//                       <FormLabel className='font-semibold text-base'>
//                         Recipient Email
//                       </FormLabel>
//                       <FormControl>
//                         <Input
//                           type='email'
//                           placeholder='email@gmail.com'
//                           autoComplete='off'
//                           {...field}
//                         />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 />
//               </div>

//               {/* Address Field */}
//               <FormField
//                 control={form.control}
//                 name='address'
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Recipient Address</FormLabel>
//                     <FormControl>
//                       <Textarea
//                         placeholder='Address'
//                         autoComplete='off'
//                         {...field}
//                       />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* Amount & Currency Fields */}
//               <div className='flex md:flex-row flex-col items-center w-full gap-3'>
//                 <FormField
//                   control={form.control}
//                   name='amount'
//                   render={({ field }) => (
//                     <FormItem className='w-full'>
//                       <FormLabel className='font-semibold text-base'>
//                         Amount
//                       </FormLabel>
//                       <FormControl>
//                         <Input
//                           type='number'
//                           placeholder='Amount'
//                           autoComplete='off'
//                           {...field}
//                         />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 />
//                 <FormField
//                   control={form.control}
//                   name='currency'
//                   render={({ field }) => (
//                     <FormItem className='w-full'>
//                       <FormLabel className='font-semibold text-base'>
//                         Currency
//                       </FormLabel>
//                       <Select
//                         onValueChange={field.onChange}
//                         value={field.value}
//                         defaultValue=''
//                       >
//                         <SelectTrigger>
//                           <SelectValue placeholder='USD' />
//                         </SelectTrigger>
//                         <SelectContent>
//                           <SelectGroup>
//                             <SelectItem value='usd'>USD</SelectItem>
//                             <SelectItem value='eur'>EUR</SelectItem>
//                           </SelectGroup>
//                         </SelectContent>
//                       </Select>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 />
//               </div>

//               {/* Payment Purpose */}
//               <FormField
//                 control={form.control}
//                 name='purpose'
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel className='font-semibold text-base'>
//                       Payment Purpose
//                     </FormLabel>
//                     <Select
//                       onValueChange={field.onChange}
//                       value={field.value}
//                       defaultValue=''
//                     >
//                       <SelectTrigger>
//                         <SelectValue placeholder='Select purpose' />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectGroup>
//                           <SelectItem value='business'>Business</SelectItem>
//                           <SelectItem value='personal'>Personal</SelectItem>
//                         </SelectGroup>
//                       </SelectContent>
//                     </Select>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />

//               {/* File Upload Section */}
//               <FormField
//                 control={form.control}
//                 name='document'
//                 render={({ field }) => (
//                   <FormItem>
//                     <FormLabel className='font-semibold text-base'>
//                       Upload Document
//                     </FormLabel>
//                     <div className='flex'>
//                       <div className='flex-1'>
//                         {uploadedFile ? (
//                           <div className='border rounded-[16px] p-4 flex items-center justify-between'>
//                             <div className='flex items-center gap-2'>
//                               <span className='border flex items-center justify-center p-2 bg-secondary rounded-[12px]'>
//                                 <File
//                                   size={18}
//                                   className='text-gray-600 w-6 h-6'
//                                 />
//                               </span>
//                               <span className='text-gray-700 flex flex-col'>
//                                 <p>{uploadedFile.name}</p>
//                                 <p>{uploadedFile.type}</p>
//                               </span>
//                             </div>
//                             <span
//                               className='border rounded-full h-10 w-10 flex items-center justify-center hover:bg-gray-200 cursor-pointer'
//                               onClick={() => {
//                                 setUploadedFile(null);
//                                 field.onChange(null);
//                               }}
//                             >
//                               <X className='text-[#474747] w-6 h-6' />
//                             </span>
//                           </div>
//                         ) : (
//                           <label
//                             htmlFor='fileUpload'
//                             className='border-dashed border-2 rounded-[16px] p-4 text-center cursor-pointer flex items-center gap-2 justify-center'
//                           >
//                             <div className='border flex items-center justify-center p-2 bg-secondary rounded-[12px]'>
//                               <Upload size={24} />
//                             </div>
//                             <div className='flex flex-col gap-2'>
//                               <span>Drag file here or choose file</span>
//                               <span className='grid grid-cols-3 items-center gap-3'>
//                                 <span className='border rounded-[20px] p-1'>
//                                   .pdf
//                                 </span>
//                                 <span className='border rounded-[20px] p-1'>
//                                   .png
//                                 </span>
//                                 <span className='border rounded-[20px] p-1'>
//                                   .jpg
//                                 </span>
//                               </span>
//                             </div>
//                           </label>
//                         )}
//                         <input
//                           id='fileUpload'
//                           type='file'
//                           accept='.jpg,.jpeg,.png,.pdf'
//                           className='hidden'
//                           onChange={(e) => {
//                             handleFileUpload(e);
//                             const file = e.target.files?.[0] || null;
//                             setUploadedFile(file);
//                             field.onChange(file);
//                           }}
//                         />
//                       </div>
//                     </div>
//                     <FormMessage />
//                   </FormItem>
//                 )}
//               />
//             </form>
//           </Form>
//         </div>

//         {/* Footer Actions */}
//         <SheetFooter className='p-3 border-t'>
//           <SheetClose asChild>
//             <Button className='w-1/2' size='sm' variant='secondary'>
//               Cancel
//             </Button>
//           </SheetClose>
//           {isLoadingRegister ? (
//             <Button
//               disabled
//               size='sm'
//               className='flex items-center justify-center gap-1 w-1/2'
//             >
//               <span>Please wait</span>
//               <Loader2 className='animate-spin' />
//             </Button>
//           ) : (
//             <Button className='w-1/2' size='sm' type='submit'>
//               Upload
//             </Button>
//           )}
//         </SheetFooter>
//       </SheetContent>
//     </Sheet>
//   );
// }

"use client";

import { useState } from "react";
import { ITicket } from "@/lib/types";
import { Sheet, SheetContent, SheetHeader } from "@/components/ui/sheet";
import { ChevronDown, ChevronUp, Maximize2, Minimize2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator"
import TicketSummary from "./TicketSummary";
import TicketActivity from "./TicketActivity";
import TicketTimestamps from "./TicketTimestamps";
import { TicketOwnerDetails } from "./TicketOwnerDetails";
import { TicketDescription } from "./TicketDescription";
import TicketUpcomingTasks from "./TicketUpcomingTasks";

export default function ViewTicket({
  open,
  setOpen,
  ticket,
  tickets,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  ticket: ITicket;
  tickets: ITicket[];
}) {
  const [screen, setScreen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(
    tickets.findIndex((t) => t.ticket_uid === ticket.ticket_uid)
  );

  const handleNext = () => {
    if (currentIndex < tickets.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const currentTicket = tickets[currentIndex];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        className={`${
          screen ? "md:w-2/3 w-full" : "lg:w-1/3 md:w-1/2 w-3/4"
        } rounded-[16px] overflow-hidden h-[97%] flex flex-col mt-3`}
      >
        {/* Header */}
        <div className='sticky top-0 flex items-center justify-between p-3'>
          <div className='flex items-center gap-2'>
            <span className='text-[24px] font-[500] font-satoshi'>
              #{currentTicket.ticket_uid}
            </span>
            <Separator className='mx-2 w-[1px] h-[28]' />
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className='w-[35px] h-[35px] flex items-center justify-center border border-[#EAECF0 rounded-[50%] bg-[#FAFAFA] hover:bg-[#FAFAFA] text-[#1D1D1D] hover:text-[#1D1D1D]'
            >
              <ChevronDown size={16} className='' />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex === tickets.length - 1}
              className='w-[35px] h-[35px] flex items-center justify-center border border-[#EAECF0] rounded-[50%] bg-[#FAFAFA] hover:bg-[#FAFAFA] text-[#1D1D1D] hover:text-[#1D1D1D]'
            >
              <ChevronUp size={16} className='' />
            </button>
            <span className='text-sm text-gray-400'>
              {currentIndex + 1} / {tickets.length}
            </span>
          </div>
          <div className='flex items-center gap-2'>
            <button
              onClick={() => setScreen(!screen)}
              className='w-[35px] h-[35px] flex items-center justify-center border border-[#EAECF0] rounded-[50%] bg-[#FAFAFA] hover:bg-[#FAFAFA] text-[#1D1D1D] hover:text-[#1D1D1D]'
            >
              {screen ? (
                <Minimize2 size={16} className='text-[#1D1D1D]' />
              ) : (
                <Maximize2 size={16} className='text-[#1D1D1D]' />
              )}
            </button>
            <button
              onClick={() => setOpen(false)}
              className='w-[35px] h-[35px] flex items-center justify-center border border-[#EAECF0] rounded-[50%] bg-[#FAFAFA] hover:bg-[#FAFAFA]  hover:text-[#1D1D1D]'
            >
              <X size={16} className='text-[#1D1D1D]' />
            </button>
          </div>
        </div>

        {/* Ticket Details */}
        {/* <div className='flex-1 overflow-y-auto p-3'>
          <h2 className='text-xl font-semibold'>{currentTicket.subject}</h2>
          <div className='mt-4 grid grid-cols-2 gap-4'>
            <div className='bg-gray-900 p-4 rounded-md'>
              <p className='text-sm text-gray-400'>Ticket Type</p>
              <p className='text-white font-semibold'>{currentTicket.type}</p>
            </div>
            <div className='bg-gray-900 p-4 rounded-md'>
              <p className='text-sm text-gray-400'>Priority</p>
              <p className='text-white font-semibold'>
                {currentTicket.priority}
              </p>
            </div>
            <div className='bg-gray-900 p-4 rounded-md'>
              <p className='text-sm text-gray-400'>Assigned To</p>
              <p className='text-white font-semibold'>
                {currentTicket.assignee.join(", ")}
              </p>
            </div>
            <div className='bg-gray-900 p-4 rounded-md'>
              <p className='text-sm text-gray-400'>Creation Time</p>
              <p className='text-white font-semibold'>
                {currentTicket.creationTime}
              </p>
            </div>
          </div>
          <div className='mt-6'>
            <p className='text-sm text-gray-400'>Description</p>
            <p className='text-white font-medium'>
              Lorem ipsum dolor sit amet consectetur.
            </p>
          </div>
        </div> */}

        <div className='flex-1 overflow-y-auto p-3 w-full'>
          <div
            className={`flex ${
              screen ? "md:flex-row flex-col space-x-3" : "flex-col space-y-3"
            } items-start`}
          >
            <div className={`space-y-3  ${screen ? "md:w-1/2 w-full" : "w-full"}`}>
              <TicketSummary ticket={currentTicket} />
              <TicketTimestamps
                lastUpdate={currentTicket.lastUpdate}
                created_at={currentTicket.created_at}
              />
              {/* <TicketOwnerDetails
                name={currentTicket.company}
                company={currentTicket.company}
                document={currentTicket.documents}
                languagePreference={currentTicket.languagePreference}
                preferredContactInfo={currentTicket.preferredContactInfo}
              /> */}
              <TicketDescription description={currentTicket.description} />
            </div>
            <div className={`space-y-3 ${screen ? "md:w-1/2 w-full" : "w-full"}`}>
              <TicketActivity ticket={currentTicket} />
              <TicketUpcomingTasks ticket={currentTicket} />
            </div>
          </div>
        </div>

        {/* Footer */}
        {/* <div className='p-3 border-t border-gray-700 flex justify-end gap-2'>
          <Button
            variant='outline'
            className='w-1/3'
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>
          <Button className='w-1/3' variant='default'>
            Save Changes
          </Button>
        </div> */}
      </SheetContent>
    </Sheet>
  );
}
