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
import { cargoSchema } from "@/lib/zodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarIcon, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { format } from "date-fns";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

import { z } from "zod";
import { useUpdateCargoMutation } from "@/redux/appData";

 export const formatArrivalDate = (date: string | Date) => {
    return format(new Date(date), "yyyy-MM-dd");
  };
  

export default function UpdateCargo({
  open,
  setOpen,
  data,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  data: any;
}) {
  const [globalError, setGlobalError] = useState<string>("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  // Initialize the update cargo mutation hook.
  const [updateCargo, { isLoading: isUpdating, error: updateError }] =
    useUpdateCargoMutation();

  // Initialize the form. The defaultValues are empty; we'll reset them when data exists.
  const form = useForm<z.infer<typeof cargoSchema>>({
    resolver: zodResolver(cargoSchema),
    defaultValues: {
      arrivalDate: undefined,
      volume: "",
      route: "",
      total: 0,
      weight: "",
      service: "",
      cargo_status: "",
    },
  });

  // When data becomes available, reset the form with the cargo details.
  useEffect(() => {
    if (data) {
      form.reset({
        arrivalDate: data.estimated_arrival_time
          ? new Date(data.estimated_arrival_time)
          : undefined,
        volume: data.volume || "",
        total: data.total_items || 0,
        weight: data.weight || "",
        service: data.services || "",
        cargo_status: data.cargo_status || "",
        route: data.route || "",
      });
    }
  }, [data, form]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file);
    }
  };

 

  const onSubmit = async (values: z.infer<typeof cargoSchema>) => {
    setGlobalError("");
    try {
      const credentials = {
        id: data.id,
        agent: data.agent, // non-editable, comes from cargo details
        client: data.client, // non-editable, comes from cargo details
        estimated_arrival_time: values.arrivalDate
          ? formatArrivalDate(values.arrivalDate)
          : null,
        total_items: values.total,
        weight: values.weight,
        volume: values.volume,
        route: values.route, // non-editable, comes from cargo details
        services: values.service,
        cargo_status: values.cargo_status,
      };

      // Call the update endpoint with the cargo id and updated form values.
      const response = await updateCargo({ id: data.id, credentials }).unwrap();
      console.log("Update response:", response);
      setOpen(false);
    } catch (error) {
      console.error("Update cargo failed:", error);
      setGlobalError("An unexpected error occurred.");
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className='w-1/2 rounded-[16px] overflow-y-auto p-3 h-[87vh]'>
        <SheetHeader>
          <SheetTitle>Update Cargo</SheetTitle>
          <SheetDescription>
            Update cargo details and click save when you&apos;re done.
          </SheetDescription>
        </SheetHeader>
        <div>
          {globalError && <ErrorMessage error={globalError} />}
          {updateError && <ErrorMessage error={(updateError as any).message} />}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
              <div className='flex md:flex-row flex-col items-center w-full gap-3'>
                <FormField
                  control={form.control}
                  name='arrivalDate'
                  render={({ field }) => (
                    <FormItem className='flex flex-col w-full'>
                      <FormLabel className='mb-[5px] text-base font-semibold'>
                        Arrival Date
                      </FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl className='bg-transparent hover:bg-transparent'>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "text-left font-normal rounded-[12px]",
                                !field.value && "text-muted-foreground"
                              )}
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
                        <PopoverContent className='w-auto p-0' align='start'>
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
                  name='weight'
                  render={({ field }) => (
                    <FormItem className='w-full'>
                      <FormLabel className='font-semibold text-base'>
                        Weight
                      </FormLabel>
                      <FormControl>
                        <Input
                          className='w-full'
                          type='text'
                          placeholder='1000lbs'
                          autoComplete='off'
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className='flex md:flex-row flex-col items-center w-full gap-3'>
                <FormField
                  control={form.control}
                  name='volume'
                  render={({ field }) => (
                    <FormItem className='w-full'>
                      <FormLabel className='font-semibold text-base'>
                        Volume
                      </FormLabel>
                      <FormControl>
                        <Input
                          className='w-full'
                          type='text'
                          placeholder='Volume'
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
                  name='total'
                  render={({ field }) => (
                    <FormItem className='w-full'>
                      <FormLabel className='font-semibold text-base'>
                        Total
                      </FormLabel>
                      <FormControl>
                        <Input
                          className='w-full'
                          type='number'
                          placeholder='Total Items'
                          autoComplete='off'
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name='route'
                render={({ field }) => (
                  <FormItem className='w-full'>
                    <FormLabel className='font-semibold text-base'>
                      Route
                    </FormLabel>
                    <FormControl>
                      <Input
                        className='w-full'
                        type='text'
                        placeholder='New York to London'
                        autoComplete='off'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className='flex md:flex-row flex-col items-center w-full gap-3'>
                <FormField
                  control={form.control}
                  name='service'
                  render={({ field }) => (
                    <FormItem className='w-full'>
                      <FormLabel className='font-semibold text-base'>
                        Service
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                        defaultValue=''
                      >
                        <SelectTrigger>
                          <SelectValue placeholder='Select service' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value='AIR'>Air</SelectItem>
                            <SelectItem value='ROAD'>Road</SelectItem>
                            <SelectItem value='SEA'>Sea</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name='cargo_status'
                  render={({ field }) => (
                    <FormItem className='w-full'>
                      <FormLabel className='font-semibold text-base'>
                        Cargo Status
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                        defaultValue=''
                      >
                        <SelectTrigger>
                          <SelectValue placeholder='Select status' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value='CONTRACT_SIGNED'>
                              CONTRACT_SIGNED
                            </SelectItem>
                            <SelectItem value='GOODS_PACKAGED'>
                              GOODS_PACKAGED
                            </SelectItem>
                            <SelectItem value='SHIPPED'>SHIPPED</SelectItem>
                            <SelectItem value='ON_TRANSIT'>
                              ON_TRANSIT
                            </SelectItem>
                            <SelectItem value='DELIVERED'>DELIVERED</SelectItem>
                            <SelectItem value='CANCELLED'>CANCELLED</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <SheetFooter>
                <SheetClose asChild>
                  <Button
                    className='w-1/2'
                    size={"sm"}
                    variant={"secondary"}
                    type='button'
                  >
                    Cancel
                  </Button>
                </SheetClose>
                {isUpdating ? (
                  <Button
                    disabled
                    size={"sm"}
                    className='flex items-center justify-center gap-1 w-1/2'
                    type='submit'
                  >
                    <span>Please wait</span>
                    <Loader2 className='animate-spin' />
                  </Button>
                ) : (
                  <Button className='w-1/2' size={"sm"} type='submit'>
                    Update
                  </Button>
                )}
              </SheetFooter>
            </form>
          </Form>
        </div>
      </SheetContent>
    </Sheet>
  );
}
