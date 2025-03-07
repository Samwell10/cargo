"use client";
import ErrorMessage from "@/components/local/errorMessage";
import LoaderDialog from "@/components/local/LoaderDialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { DialogTitle } from "@/components/ui/dialog";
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
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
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
import { ITicket } from "@/lib/types";
import { ticketSchema } from "@/lib/zodSchema";
import { useCreateTicketMutation } from "@/redux/appData";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import {
  CalendarIcon,
  ChevronDown,
  ChevronUp,
  File,
  Loader2,
  Maximize2,
  Minimize2,
  Upload,
  X,
} from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { formatArrivalDate } from "../../cargo/[id]/(components)/UpdateCargo";

export default function NewTicket({
  open,
  setOpen,
  ticket,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  ticket?: ITicket | null;
}) {
  const [globalError, setGlobalError] = useState<string>("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [termsAccepted, setTermsAccepted] = useState<boolean>(false);
  const [screen, setScreen] = useState(false);
  const [
    createTicket,
    {
      isLoading: isLoadingCreate,
      isSuccess: isSuccessCreate,
      isError: isErrorCreate,
      error: errorCreate,
    },
  ] = useCreateTicketMutation();

  const form = useForm<z.infer<typeof ticketSchema>>({
    resolver: zodResolver(ticketSchema),
    defaultValues: ticket
      ? {
          name: ticket.name,
          priority_level: ticket.priority_level,
          ticket_type: ticket.ticket_type,
          description: ticket.description,
          size: ticket.size,
          price: ticket.price,
          port_of_loading: ticket.port_of_loading,
          port_of_destination: ticket.port_of_destination,
          date_of_loading: ticket.date_of_loading,
          date_of_arrival: ticket.date_of_arrival,
          agents: ticket.agents,
          documents: ticket.documents || undefined,
        }
      : {
          name: "",
          priority_level: undefined,
          ticket_type: undefined,
          description: "",
          size: "",
          price: 0,
          port_of_loading: "",
          port_of_destination: "",
          date_of_loading: new Date(),
          date_of_arrival: new Date(),
          agents: "",
          documents: undefined,
        },
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file);
    }
  };

  const onSubmit = async (values: z.infer<typeof ticketSchema>) => {
    setGlobalError("");
    try {
      const credentials = {
        name: values.name,
        priority_level: values.priority_level,
        ticket_type: values.ticket_type,
        description: values.description,
        documents: uploadedFile,
        ...(values.ticket_type === "GROUPAGE" && {
          groupage: {
            size: values.size,
            price: values.price,
            port_of_loading: values.port_of_loading,
            port_of_destination: values.port_of_destination,
            date_of_loading: values.date_of_loading
              ? formatArrivalDate(values.date_of_loading)
              : null,
            date_of_arrival: values.date_of_arrival
              ? formatArrivalDate(values.date_of_arrival)
              : null,
            agents: [values.agents],
          },
        }),
      };
      console.log(credentials);
      await createTicket(credentials);
    } catch (error) {
      // toast.error("An unexpected error occurred.");
      setGlobalError("An unexpected error occurred.");
      console.error("An error occurred:", error);
    }
  };

  React.useEffect(() => {
    if (isSuccessCreate) {
      setOpen(false);
      toast.success(`Create Successful`);
    } else if (isErrorCreate) {
      if ("data" in errorCreate && typeof errorCreate.data === "object") {
        const errorMessage = (errorCreate.data as { message?: string })
          ?.message;
        setGlobalError(errorMessage || "Create failed.");
        toast.error(errorMessage || "Create failed.", {
          position: "top-center",
        });
      } else {
        setGlobalError("An unexpected error occurred.");
        toast.error("An unexpected error occurred.", {
          position: "top-center",
        });
      }
    }
  }, [isSuccessCreate, isErrorCreate, errorCreate]);

  const ticket_type = form.watch("ticket_type");
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {/* <LoaderDialog title={"Loading Groupage"} isLoading={loading} /> */}
      <SheetContent
        className={`${
          screen ? "w-3/4" : "w-1/2"
        } rounded-[16px] overflow-hidden h-full flex flex-col`}
      >
        {/* Fixed Header */}
        <div className='sticky top-0 flex items-center justify-between bg-white dark:bg-[#111] text-black dark:text-white p-3 border-b border-gray-300 dark:border-gray-700'>
          {/* Left Section: Ticket ID & Expand/Collapse */}
          <DialogTitle className='sr-only'>h</DialogTitle>
          <div className='flex items-center gap-2'>
            <span className='text-lg font-semibold'>Create New Ticket</span>
          </div>

          {/* Right Section: Fullscreen & Close */}
          <div className='flex items-center gap-2'>
            <button
              onClick={() => setScreen(!screen)}
              className='p-1 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700'
            >
              {screen ? (
                <Minimize2 size={16} className='text-black dark:text-white' />
              ) : (
                <Maximize2 size={16} className='text-black dark:text-white' />
              )}
            </button>
            <button
              onClick={() => setOpen(!open)}
              className='p-1 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700'
            >
              <X size={16} className='text-black dark:text-white' />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className='flex-1 overflow-y-auto p-3'>
          {globalError && <ErrorMessage error={globalError} />}

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
              <FormField
                control={form.control}
                name='name'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ticket Name</FormLabel>
                    <FormControl>
                      <Input type='text' placeholder='Name' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className='grid grid-cols-2 gap-4'>
                <FormField
                  control={form.control}
                  name='priority_level'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Priority Level</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder='Priority level' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value='LOW'>Low</SelectItem>
                            <SelectItem value='MEDIUM'>Medium</SelectItem>
                            <SelectItem value='HIGH'>High</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name='ticket_type'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ticket Type</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder='Select Ticket Type' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value='PAYMENT_ISSUES'>
                              Payment Issues
                            </SelectItem>
                            <SelectItem value='DOCUMENT_VERIFICATION'>
                              Document Verification
                            </SelectItem>
                            <SelectItem value='SMART_CONTRACT'>
                              Smart Contract
                            </SelectItem>
                            <SelectItem value='GENERAL_SUPPORT'>
                              General Support
                            </SelectItem>
                            <SelectItem value='GROUPAGE'>Groupage</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              {ticket_type === "GROUPAGE" && (
                <>
                  <div className='grid grid-cols-2 gap-4'>
                    <FormField
                      control={form.control}
                      name='size'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Size</FormLabel>
                          <FormControl>
                            <Input type='text' placeholder='11ft' {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name='price'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Price</FormLabel>
                          <FormControl>
                            <Input
                              type='number'
                              placeholder='$350'
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className='grid grid-cols-2 gap-4'>
                    <FormField
                      control={form.control}
                      name='port_of_loading'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Port of Loading</FormLabel>
                          <FormControl>
                            <Input
                              type='text'
                              placeholder='New York'
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name='port_of_destination'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Port of Destination</FormLabel>
                          <FormControl>
                            <Input
                              type='text'
                              placeholder='Hong kong'
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className='grid grid-cols-2 gap-4'>
                    <FormField
                      control={form.control}
                      name='date_of_loading'
                      render={({ field }) => (
                        <FormItem className='flex flex-col w-full'>
                          <FormLabel className=''>Date of Loading</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl className='bg-transparent hover:bg-transparent'>
                                <Button
                                  variant='outline'
                                  className='text-left font-normal rounded-[12px]'
                                >
                                  {field.value ? (
                                    format(field.value, "PPP")
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
                                  <CalendarIcon className='ml-auto h-4 w-4 opacity-50' />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent
                              className='w-auto p-0'
                              align='start'
                            >
                              <Calendar
                                mode='single'
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) => date < new Date()}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name='date_of_arrival'
                      render={({ field }) => (
                        <FormItem className='flex flex-col w-full'>
                          <FormLabel className=''>Date of Arrival</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl className='bg-transparent hover:bg-transparent'>
                                <Button
                                  variant='outline'
                                  className='text-left font-normal rounded-[12px]'
                                >
                                  {field.value ? (
                                    format(field.value, "PPP")
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
                                  <CalendarIcon className='ml-auto h-4 w-4 opacity-50' />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent
                              className='w-auto p-0'
                              align='start'
                            >
                              <Calendar
                                mode='single'
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) => date < new Date()}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name='agents'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Add Agent</FormLabel>
                        <FormControl>
                          <Input
                            type='text'
                            placeholder='John Doe'
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </>
              )}

              <FormField
                control={form.control}
                name='description'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea
                        className=''
                        placeholder='description'
                        autoComplete='off'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='documents'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className='font-semibold text-base'>
                      Upload Document
                    </FormLabel>
                    <div className='flex'>
                      <div className='flex-1'>
                        {uploadedFile ? (
                          <div className='border rounded-[16px] p-4 flex items-center justify-between'>
                            <div className='flex items-center gap-2'>
                              <span className='border flex items-center justify-center p-2 bg-secondary rounded-[12px]'>
                                <File
                                  size={18}
                                  className='text-gray-600 w-6 h-6'
                                />
                              </span>
                              <span className='text-gray-700 flex flex-col'>
                                <p>{uploadedFile.name}</p>
                                <p>{uploadedFile.type}</p>
                              </span>
                            </div>
                            <span
                              className='border rounded-full h-10 w-10 flex items-center justify-center hover:bg-gray-200 cursor-pointer'
                              onClick={() => {
                                setUploadedFile(null);
                                field.onChange(null); // Clear the file in the form state
                              }}
                            >
                              <X className='text-[#474747] w-6 h-6' />
                            </span>
                          </div>
                        ) : (
                          <label
                            htmlFor='fileUpload'
                            className='border-dashed border-2 rounded-[16px] p-4 text-center cursor-pointer flex items-center gap-2 justify-center'
                          >
                            {/* <span>Upload Document</span> */}
                            <div className='border flex items-center justify-center p-2 bg-secondary rounded-[12px]'>
                              <Upload size={24} />
                            </div>
                            <div className='flex flex-col gap-2'>
                              <span>Drag file here or choose file</span>
                              <span className='grid grid-cols-3 items-center gap-3'>
                                <span className='border rounded-[20px] p-1'>
                                  .pdf
                                </span>
                                <span className='border rounded-[20px] p-1'>
                                  .png
                                </span>
                                <span className='border rounded-[20px] p-1'>
                                  .jpg
                                </span>
                              </span>
                            </div>
                          </label>
                        )}
                        <input
                          id='fileUpload'
                          type='file'
                          accept='.jpg,.jpeg,.png,.pdf'
                          className='hidden'
                          onChange={(e) => {
                            handleFileUpload(e);
                            const file = e.target.files?.[0] || null;
                            setUploadedFile(file);
                            field.onChange(file); // Update the form state with the single file
                          }}
                        />
                      </div>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>

        {/* Footer Actions */}
        <SheetFooter className='p-3 border-t'>
          <SheetClose asChild>
            <Button className='w-1/2' size='sm' variant='secondary'>
              Cancel
            </Button>
          </SheetClose>
          {isLoadingCreate ? (
            <Button
              disabled
              size='sm'
              className='flex items-center justify-center gap-1 w-1/2'
            >
              <span>Please wait</span>
              <Loader2 className='animate-spin' />
            </Button>
          ) : (
            <Button
              onClick={form.handleSubmit(onSubmit)}
              className='w-1/2'
              size='sm'
              type='submit'
            >
              Confirm
            </Button>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
