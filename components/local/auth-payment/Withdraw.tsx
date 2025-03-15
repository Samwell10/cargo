"use client";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { Loader2, TriangleAlert } from "lucide-react";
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
import {
  useCreateBankMutation,
  useUpdateBankMutation,
  useWithdrawMutation,
} from "@/redux/appData";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const withdrawSchema = z.object({
  amount: z.coerce.number().min(0, "Amount must be greater than 0"),
  bank_account_id: z.string().min(1, "Please select a bank account"),
});

interface WithdrawProps {
  banks: any[];
  onClose: () => void;
  isLoadingBank: boolean;
  isErrorBank: boolean;
}

export default function Withdraw({
  banks,
  onClose,
  isLoadingBank,
  isErrorBank,
}: WithdrawProps) {
  const [globalError, setGlobalError] = useState<string>("");

  const [
    withdraw,
    {
      isLoading: isWithdraw,
      isError: isErrorWithdraw,
      isSuccess: isSuccessWithdraw,
      error: errorWithdraw,
    },
  ] = useWithdrawMutation();

  const form = useForm<z.infer<typeof withdrawSchema>>({
    resolver: zodResolver(withdrawSchema),
    defaultValues: {
      amount: 0,
      bank_account_id: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof withdrawSchema>) => {
    setGlobalError("");
    try {
      await withdraw(values);
    } catch (error) {
      // toast.error("An unexpected error occurred.");
      setGlobalError("An unexpected error occurred.");
      console.error("An error occurred:", error);
    }
  };

  React.useEffect(() => {
    if (isSuccessWithdraw) {
      toast.success(`Added Successfully`, {
        position: "top-center",
      });
      onClose();
    } else if (isErrorWithdraw) {
      if ("data" in errorWithdraw && typeof errorWithdraw.data === "object") {
        const errorMessage = (errorWithdraw.data as { message?: string })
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
  }, [isSuccessWithdraw, isErrorWithdraw, errorWithdraw]);

  return (
    <div className=' w-full'>
      <div className=''>
        {globalError && <ErrorMessage error={globalError} />}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
            <FormField
              control={form.control}
              name='bank_account_id'
              render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>Bank</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    defaultValue=''
                  >
                    <SelectTrigger>
                      <SelectValue placeholder='Select bank' />
                    </SelectTrigger>
                    <SelectContent>
                      {isLoadingBank ? (
                        <div className='flex items-center gap-1 text-xs'>
                          Loading bank accounts...
                          <Loader2 className='animate-spin' />
                        </div>
                      ) : isErrorBank ? (
                        <div className='flex items-center gap-1 text-xs text-red-500'>
                          Error loading bank accounts
                          <TriangleAlert />
                        </div>
                      ) : banks && banks.length > 0 ? (
                        <SelectGroup>
                          {banks.map(
                            (
                              bank: {
                                id: string;
                                bank_name: string;
                              },
                              index: number
                            ) => (
                              <SelectItem key={index} value={String(bank.id)}>
                                {bank.bank_name}
                              </SelectItem>
                            )
                          )}
                        </SelectGroup>
                      ) : (
                        <div className='flex items-center gap-1 text-xs'>
                          No bank accounts available
                        </div>
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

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
                      placeholder='Enter withdrawal amount'
                      autoComplete='off'
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className='w-full mt-5'>
              {isWithdraw ? (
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
                  <Button className='w-1/2' type='submit'>
                    Place withdrawal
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
