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
import { zodResolver } from "@hookform/resolvers/zod";
import { File, Loader2, Upload, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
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

  const isLoadingRegister = false;

  //   login,
  //   {
  //     isLoading: isLoadingLogin,
  //     isSuccess: isSuccessLogin,
  //     isError: isErrorLogin,
  //     error: errorLogin,
  //   },
  // ] = useLoginMutation();

  const form = useForm<z.infer<typeof paymentSchema>>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      name: "",
      email: "",
      amount: 0,
      address: "",
      currency: "",
      purpose: "",
      document: undefined,
    },
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile(file);
    }
  };

  const onSubmit = async (values: z.infer<typeof paymentSchema>) => {
    setGlobalError("");
    try {
      console.log(values);

      // await login(credentials);
    } catch (error) {
      // toast.error("An unexpected error occurred.");
      setGlobalError("An unexpected error occurred.");
      console.error("An error occurred:", error);
    }
  };

  // React.useEffect(() => {
  //   if (isSuccessLogin) {
  //     toast.success(`Login Successful`, {
  //       position: "top-center",
  //     });
  //   } else if (isErrorLogin) {
  //     if ("data" in errorLogin && typeof errorLogin.data === "object") {
  //       const errorMessage = (errorLogin.data as { message?: string })?.message;
  //       setGlobalError(errorMessage || "Login failed.");
  //       toast.error(errorMessage || "Login failed.", {
  //         position: "top-center",
  //       });
  //     } else {
  //       setGlobalError("An unexpected error occurred.");
  //       toast.error("An unexpected error occurred.", {
  //         position: "top-center",
  //       });
  //     }
  //   }
  // }, [isSuccessLogin, isErrorLogin, errorLogin, router]);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {/* <SheetTrigger>
      {" "}
      </SheetTrigger> */}
      <SheetContent className='w-1/2 rounded-[16px] overflow-hidden h-full flex flex-col'>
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
              <div className='flex md:flex-row flex-col items-center w-full gap-3'>
                <FormField
                  control={form.control}
                  name='name'
                  render={({ field }) => (
                    <FormItem className='w-full'>
                      <FormLabel className='font-semibold text-base'>
                        Receipient Name
                      </FormLabel>
                      <FormControl>
                        <Input
                          className='  w-full '
                          type='text'
                          placeholder='Name'
                          autoComplete='off'
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />{" "}
                <FormField
                  control={form.control}
                  name='email'
                  render={({ field }) => (
                    <FormItem className='w-full'>
                      <FormLabel className='font-semibold text-base'>
                        Receipient Email
                      </FormLabel>
                      <FormControl>
                        <Input
                          className='w-full'
                          type='email'
                          placeholder='email@gmail.com'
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
                name='address'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Receipient Address</FormLabel>
                    <FormControl>
                      <Textarea
                        className=''
                        placeholder='Address'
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
                          placeholder='Amount'
                          autoComplete='off'
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />{" "}
                <FormField
                  control={form.control}
                  name='currency'
                  render={({ field }) => (
                    <FormItem className='w-full'>
                      <FormLabel className='font-semibold text-base'>
                        Currency
                      </FormLabel>{" "}
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                        defaultValue=''
                      >
                        <SelectTrigger>
                          <SelectValue placeholder='USD' />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            <SelectItem value='admin'>Business</SelectItem>
                            <SelectItem value='user'>Agent</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name='purpose'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className='font-semibold text-base'>
                      Payment Purpose
                    </FormLabel>{" "}
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      defaultValue=''
                    >
                      <SelectTrigger>
                        <SelectValue placeholder='purpose' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value='admin'>Business</SelectItem>
                          <SelectItem value='user'>Agent</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='document'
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

              {/* <div className='mt-4'>
                <label className='inline-flex items-center'>
                  <input
                    type='checkbox'
                    className=' cursor-pointer rounded shadow-sm'
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                  />
                  <span className='ml-2 text-base text-gray-700'>
                    I agree to the{" "}
                    <Link
                      href='/terms-and-conditions'
                      className='font-semibold underline underline-offset-1'
                    >
                      Terms and Conditions
                    </Link>
                  </span>
                </label>
              </div> */}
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
          {isLoadingRegister ? (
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
              Upload
            </Button>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
