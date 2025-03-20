"use client";
import ErrorMessage from "@/components/local/errorMessage";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { paymentSchema } from "@/lib/zodSchema";
import {
  useGetAllContractsQuery,
  useGetMilestonesQuery,
  useGetTicketQuery,
  usePaymentMutation,
} from "@/redux/appData";
import { RootState } from "@/redux/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { File, Loader2, TriangleAlert, Upload, X } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import { z } from "zod";

export default function NewPayment({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const [globalError, setGlobalError] = useState<string>("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [termsAccepted, setTermsAccepted] = useState<boolean>(false);
  const user = useSelector((state: RootState) => state.user);
  const [contractUid, setContractUid] = useState("");
  const [selectedTicket, setSelectedTicket] = useState<any>(null);

  const {
    isLoading: isLoadingTicket,
    data: tickets,
    isError: isErrorTicket,
  } = useGetTicketQuery(undefined);

  console.log("ticket", tickets);

  const {
    data: contractsData,
    isLoading: isLoadingContracts,
    isError: isErrorContracts,
  } = useGetAllContractsQuery(undefined);

  // Filter contracts based on user role

  const contracts = contractsData ? contractsData : [];

  // const filteredContracts = contracts.filter((contract: any) => {
  //   if (user?.role === "CLIENT") {
  //     // Return contracts where the client's id matches the logged-in user
  //     return contract.client_data && contract.client === user?.id;
  //   } else if (user?.role === "AGENT") {
  //     // Return contracts where the status is SIGNED_BY_CLIENT
  //     return contract.freight_agent === user.id;
  //   }
  //   return false;
  // });

  // console.log("contract", filteredContracts);
  const {
    data: milestonesData,
    isLoading: isLoadingMilestone,
    isError: isErrorMilestone,
  } = useGetMilestonesQuery(
    { contract_uid: contractUid },
    { skip: !contractUid }
  );
  const milestones = milestonesData?.data ? milestonesData?.data : [];
  // console.log("milesotne", milestones);

  const [
    payment,
    {
      isLoading: isLoadingPayment,
      isSuccess: isSuccessPayment,
      isError: isErrorPayment,
      error: errorPayment,
    },
  ] = usePaymentMutation();

  const filteredContracts = contracts.filter((contract: any) => {
    if (user?.role === "CLIENT") {
      return contract.client_data && contract.client === user?.id && contract.status !== "COMPLETED" && contract.status !== "SIGNED_BY_CLIENT";
    } else if (user?.role === "AGENT") {
      return contract.freight_agent === user.id && contract.status !== "COMPLETED" && contract.status !== "SIGNED_BY_CLIENT";
    }
    return false;
  });

  const form = useForm<z.infer<typeof paymentSchema>>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      payment_type: undefined,
      ticket: "",
      amount: 0,
      contract: "",
      milestone: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof paymentSchema>) => {
    setGlobalError("");
    try {
      const credentials = {
        amount: values.amount,
        payment_type: values.payment_type,
        related_id:
          values.payment_type === "CONTRACT_MILESTONE"
            ? values.milestone
            : values.ticket,
      };
      console.log(values, credentials);

      await payment(credentials);
    } catch (error) {
      // toast.error("An unexpected error occurred.");
      setGlobalError("An unexpected error occurred.");
      console.error("An error occurred:", error);
    }
  };

  React.useEffect(() => {
    if (isSuccessPayment) {
      toast.success(`Payment Successful`, {
        position: "top-center",
      });
      setOpen(false);
    } else if (isErrorPayment) {
      if ("data" in errorPayment && typeof errorPayment.data === "object") {
        const errorMessage = (errorPayment.data as { message?: string })
          ?.message;
        setGlobalError(errorMessage || "Login failed.");
        toast.error(errorMessage || "Login failed.", {
          position: "top-center",
        });
      } else {
        setGlobalError("An unexpected error occurred.");
        toast.error("An unexpected error occurred.", {
          position: "top-center",
        });
      }
    }
  }, [isSuccessPayment, isErrorPayment, errorPayment]);

  const paymentType = form.watch("payment_type");

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {/* <SheetTrigger>
      {" "}
      </SheetTrigger> */}
      <SheetContent className='w-1/2 rounded-[16px] overflow-hidden h-[97%] mt-3 flex flex-col'>
        <div className='sticky top-0 flex items-center justify-between bg-white dark:bg-[#111] text-black dark:text-white p-3 border-b border-gray-300 dark:border-gray-700'>
          {/* Left Section: Ticket ID & Expand/Collapse */}
          <SheetTitle>New Payment</SheetTitle>
          {/* <div className='flex items-center gap-2'>
            <span className='text-lg font-semibold'>Create New Payment</span>
          </div> */}

          {/* Right Section: Fullscreen & Close */}
          <div className='flex items-center gap-2'>
            <button
              onClick={() => setOpen(!open)}
              className='p-1 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700'
            >
              <X size={16} className='text-black dark:text-white' />
            </button>
          </div>
        </div>

        <div className='flex-1 overflow-y-auto p-3'>
          {globalError && <ErrorMessage error={globalError} />}

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
              <FormField
                control={form.control}
                name='payment_type'
                render={({ field }) => (
                  <FormItem className='w-full'>
                    <FormLabel className=''>Payment Type</FormLabel>{" "}
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      defaultValue=''
                    >
                      <SelectTrigger>
                        <SelectValue placeholder='select payment type' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value='CONTRACT_MILESTONE'>
                            Contract milestone
                          </SelectItem>
                          <SelectItem value='GROUPAGE'>Groupage</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {paymentType === "CONTRACT_MILESTONE" && (
                <div className='flex md:flex-row flex-col items-center w-full gap-3'>
                  <FormField
                    control={form.control}
                    name='contract'
                    render={({ field }) => (
                      <FormItem className='w-full'>
                        <FormLabel className=''>Contract</FormLabel>{" "}
                        <Select
                          onValueChange={(value) => {
                            field.onChange(value); // Update form state
                            setContractUid(value); // Fetch milestones
                          }}
                          value={field.value}
                          defaultValue=''
                        >
                          <SelectTrigger>
                            <SelectValue placeholder='select contract' />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              {isLoadingContracts ? (
                                <div className='flex items-center gap-1 text-xs'>
                                  Loading contracts
                                  <Loader2 className='animate-spin' />
                                </div>
                              ) : isErrorContracts ? (
                                <div className='flex items-center gap-1 text-xs text-red-500'>
                                  Error loading contracts
                                  <TriangleAlert />
                                </div>
                              ) : filteredContracts &&
                                filteredContracts?.length > 0 ? (
                                filteredContracts?.map(
                                  (
                                    contract: {
                                      uid: string;
                                      client_data?: any;
                                      freight_agent_data?: any;
                                    },
                                    index: number
                                  ) => {
                                    // Extract client and agent data safely
                                    const clientData =
                                      contract?.client_data || {};
                                    const freightAgentData =
                                      contract?.freight_agent_data || {};

                                    const clientName =
                                      clientData?.name ||
                                      clientData?.name ||
                                      "Unknown Client";
                                    const freightAgentName =
                                      freightAgentData?.name ||
                                      "Unknown Freight Agent";

                                    // Function to truncate text
                                    const truncate = (
                                      text: string,
                                      maxLength = 10
                                    ) =>
                                      text.length > maxLength
                                        ? text.substring(0, maxLength) + "..."
                                        : text;

                                    return (
                                      <SelectItem
                                        className=''
                                        key={index}
                                        value={contract.uid.toString()}
                                      >
                                        {`${truncate(
                                          clientName
                                        )} and ${truncate(freightAgentName)}`}
                                      </SelectItem>
                                    );
                                  }
                                )
                              ) : (
                                <div className='flex items-center gap-1 text-xs'>
                                  No contracts available
                                </div>
                              )}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name='milestone'
                    render={({ field }) => (
                      <FormItem className='w-full'>
                        <FormLabel>Milestone</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                          defaultValue=''
                        >
                          <SelectTrigger>
                            <SelectValue placeholder='Select milestone' />
                          </SelectTrigger>
                          <SelectContent>
                            {isLoadingMilestone ? (
                              <div className='flex items-center gap-1 text-xs'>
                                Loading milestones...
                                <Loader2 className='animate-spin' />
                              </div>
                            ) : isErrorMilestone ? (
                              <div className='flex items-center gap-1 text-xs text-red-500'>
                                Error loading milestones
                                <TriangleAlert />
                              </div>
                            ) : milestones && milestones.length > 0 ? (
                              <SelectGroup>
                                {milestones.map(
                                  (
                                    milestone: {
                                      id: string;
                                      description: string;
                                    },
                                    index: number
                                  ) => (
                                    <SelectItem
                                      key={index}
                                      value={String(milestone.id)}
                                    >
                                      {milestone.description}
                                    </SelectItem>
                                  )
                                )}
                              </SelectGroup>
                            ) : (
                              <div className='flex items-center gap-1 text-xs'>
                                No milestones available
                              </div>
                            )}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}
              {paymentType === "GROUPAGE" && (
                <FormField
                  control={form.control}
                  name='ticket'
                  render={({ field }) => (
                    <FormItem className='w-full'>
                      <FormLabel className=''>Ticket</FormLabel>{" "}
                      <Select
                        onValueChange={(value) => {
                          field.onChange(value); // Update form state
                          const selected = tickets.find(
                            (ticket: any) => ticket.ticket_uid === value
                          );
                          setSelectedTicket(selected || null);

                          // Set the amount field only for GROUPAGE
                          if (selected && paymentType === "GROUPAGE") {
                            form.setValue(
                              "amount",
                              parseFloat(selected.groupage_data.price),
                              {
                                shouldValidate: true, // Ensures validation runs
                                shouldDirty: true, // Marks the field as changed
                              }
                            );
                          }
                        }}
                        value={field.value}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder='select ticket' />
                        </SelectTrigger>
                        <SelectContent>
                          {isLoadingTicket ? (
                            <div className='flex items-center gap-1 text-xs'>
                              Loading tickets...
                              <Loader2 className='animate-spin' />
                            </div>
                          ) : isErrorTicket ? (
                            <div className='flex items-center gap-1 text-xs text-red-500'>
                              Error loading tickets
                              <TriangleAlert />
                            </div>
                          ) : tickets && tickets.length > 0 ? (
                            <SelectGroup>
                              {tickets.map(
                                (
                                  ticket: {
                                    ticket_uid: string;
                                    name: string;
                                  },
                                  index: number
                                ) => (
                                  <SelectItem
                                    key={index}
                                    value={String(ticket.ticket_uid)}
                                  >
                                    {ticket.name}
                                  </SelectItem>
                                )
                              )}
                            </SelectGroup>
                          ) : (
                            <div className='flex items-center gap-1 text-xs'>
                              No tickets available
                            </div>
                          )}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
              <FormField
                control={form.control}
                name='amount'
                render={({ field }) => (
                  <FormItem className='w-full'>
                    <FormLabel className='font-semibold text-base'>
                      Amount
                    </FormLabel>
                    <FormControl>
                      <Input
                        className='w-full '
                        type='number'
                        placeholder='Enter milestone amount'
                        autoComplete='off'
                        readOnly={paymentType === "GROUPAGE"} // Make readonly if Groupage
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>
        <SheetFooter className='p-3 border-t'>
          <SheetClose asChild>
            <Button
              className='w-1/2'
              size={"sm"}
              variant={"secondary"}
              type='submit'
            >
              Cancel
            </Button>
          </SheetClose>
          {isLoadingPayment ? (
            <Button
              disabled
              size={"sm"}
              className='flex items-center justify-center gap-1 w-1/2'
              type='submit'
            >
              {" "}
              <span>Please wait</span>
              <Loader2 className='animate-spin' />
            </Button>
          ) : (
            <Button
              onClick={form.handleSubmit(onSubmit)}
              className='w-1/2'
              size={"sm"}
              type='submit'
            >
              Pay Now
            </Button>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
