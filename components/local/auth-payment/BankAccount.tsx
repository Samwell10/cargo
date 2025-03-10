// SignupPage.tsx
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
import { Loader2 } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { userPaymentSchema } from "@/lib/zodSchema";
import { useState } from "react";
import ErrorMessage from "@/components/local/errorMessage";
import Link from "next/link";

export default function BankAccount() {
  const [globalError, setGlobalError] = useState<string>("");

  const isLoadingRegister = false;

  //   login,
  //   {
  //     isLoading: isLoadingLogin,
  //     isSuccess: isSuccessLogin,
  //     isError: isErrorLogin,
  //     error: errorLogin,
  //   },
  // ] = useLoginMutation();

  const form = useForm<z.infer<typeof userPaymentSchema>>({
    resolver: zodResolver(userPaymentSchema),
    defaultValues: {
      bankName: "",
      bankBranch: "",
      accountNumber: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof userPaymentSchema>) => {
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
    <div className=' w-full'>
      <div className=''>
        {globalError && <ErrorMessage error={globalError} />}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
            <FormField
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
            />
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
              name='accountNumber'
              render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel className='font-semibold text-base'>
                    Account Number{" "}
                  </FormLabel>
                  <FormControl>
                    <Input
                      className='  w-full '
                      type='text'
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
              {isLoadingRegister ? (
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
                    Continue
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
