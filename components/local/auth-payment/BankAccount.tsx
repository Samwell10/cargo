// SignupPage.tsx
"use client";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
// import {
//   Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { Loader2 } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import React, { useState } from "react";
import ErrorMessage from "@/components/local/errorMessage";
import Link from "next/link";
import { useCreateBankMutation } from "@/redux/appData";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const bankSchema = z.object({
  bank_name: z.string().min(1, "Bank name is required"),
  account_number: z.string().min(5, "Account number is required"),
  swift_code: z.string().min(3, "Swift code is required"),
});

export default function BankAccount() {
  const [globalError, setGlobalError] = useState<string>("");
  const router = useRouter();
  const [
    createBank,
    {
      isLoading: isCreatingBank,
      isError: isErrorBank,
      isSuccess: isSuccessBank,
      error: errorBank,
    },
  ] = useCreateBankMutation();

  const form = useForm<z.infer<typeof bankSchema>>({
    resolver: zodResolver(bankSchema),
    defaultValues: {
      bank_name: "",
      swift_code: "",
      account_number: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof bankSchema>) => {
    setGlobalError("");
    try {
      console.log(values);

      await createBank(values);
    } catch (error) {
      // toast.error("An unexpected error occurred.");
      setGlobalError("An unexpected error occurred.");
      console.error("An error occurred:", error);
    }
  };

  React.useEffect(() => {
    if (isSuccessBank) {
      toast.success(`Added Successfully`, {
        position: "top-center",
      });
      router.push("/onboarding/connect-payment/card");
    } else if (isErrorBank) {
      if ("data" in errorBank && typeof errorBank.data === "object") {
        const errorMessage = (errorBank.data as { message?: string })?.message;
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
  }, [isSuccessBank, isErrorBank, errorBank, router]);

  return (
    <div className=' w-full'>
      <div className=''>
        {globalError && <ErrorMessage error={globalError} />}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
            {/* <FormField
              control={form.control}
              name='bankName'
              render={({ field }) => (
                <FormItem>
                  <FormLabel className='font-semibold text-base'>
                    Bank Name{" "}
                  </FormLabel>{" "}
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    defaultValue=''
                  >
                    <SelectTrigger>
                      <SelectValue placeholder='Select bank' />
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
            /> */}
            <FormField
              control={form.control}
              name='bank_name'
              render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel className='font-semibold text-base'>
                    Bank Name{" "}
                  </FormLabel>
                  <FormControl>
                    <Input
                      className='  w-full '
                      type='text'
                      placeholder='Wells Fargo'
                      autoComplete='off'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />{" "}
            {/* <FormField
              control={form.control}
              name="bankBranch"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-semibold text-base">
                    Bank Branch{" "}
                  </FormLabel>{" "}
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    defaultValue=""
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="select bank branch" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="admin">Business</SelectItem>
                        <SelectItem value="user">Agent</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            /> */}
            <FormField
              control={form.control}
              name='account_number'
              render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel className='font-semibold text-base'>
                    Account Number{" "}
                  </FormLabel>
                  <FormControl>
                    <Input
                      className='  w-full '
                      type='number'
                      placeholder='0948736783'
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
              name='swift_code'
              render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel className='font-semibold text-base'>
                    Swift Code{" "}
                  </FormLabel>
                  <FormControl>
                    <Input
                      className='w-full '
                      type='number'
                      placeholder='0948736783'
                      autoComplete='off'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />{" "}
            {/* <FormField
              control={form.control}
              name="accountNumber"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel className="font-semibold text-base">
                    Confirm Account Number{" "}
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="  w-full "
                      type="text"
                      placeholder="0948736783"
                      autoComplete="off"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            /> */}
            <div className='w-full mt-5'>
              {isCreatingBank ? (
                <Button
                  disabled
                  className='flex items-center justify-center gap-1 w-full'
                  type='submit'
                >
                  {" "}
                  <span>Please wait</span>
                  <Loader2 className='animate-spin' />
                </Button>
              ) : (
                <div className='flex w-full gap-5'>
                  <Button variant={"outline"} className='w-1/2' type='submit'>
                    <Link href='/'>Skip</Link>
                  </Button>
                  <Button className='w-1/2' type='submit'>
                    Add Bank
                  </Button>
                </div>
              )}
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
