"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useResetPasswordMutation, useVerifyEmailMutation } from "@/redux/appData";
import { AnimatePresence, motion } from "framer-motion";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";

export default function ResetPage({
  uid,
  token,
}: {
  uid: string;
  token: string;
}) {
  const router = useRouter();
  const [globalError, setGlobalError] = useState<string>("");
    const [showPassword, setShowPassword] = useState({
        new: false,
        confirm: false,
    });
  const [resetPassword, { isLoading}] =
    useResetPasswordMutation();
  // const [requestNewLink, { isLoading: isLoadingNewLink }] =
  //   useRequestNewLinkMutation();
  const isLoadingNewLink = false;
  const form = useForm({ defaultValues: { newPassword: "", confirmPassword: "" } });
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (data: { newPassword: any; confirmPassword: any; }) => {
    if (data.newPassword !== data.confirmPassword) {
      setGlobalError("Passwords do not match.");
      return;
    }

    try {
      const response = await resetPassword({
        uuid: uid,
        token: token,
        credentials: { new_password: data.newPassword, confirm_password: data.confirmPassword },
      }).unwrap();

      if (response?.status) {
        toast.success("Password reset successful!");
        router.push("/login");
      } else {
        setGlobalError("Failed to reset password. Please try again.");
      }
    } catch (error) {
      setGlobalError("An error occurred. Please try again.");
    }
  };
  return (
    <div className='flex flex-col items-center justify-center h-screen max-w-md mx-auto '>
    <AnimatePresence>
      <motion.div
        key='signUpForm' // Make sure key is constant for this component to animate once
        initial={{ opacity: 0, x: 20 }} // Starting animation state
        animate={{ opacity: 1, x: 0 }} // Ending animation state
        transition={{ duration: 1 }} // Transition duration
      >
        <div className='w-full border p-6 rounded-[16px]'>
          <h1 className='text-[24px] font-bold text-[#161616] dark:text-gray-300 font-satoshi mb-5'>
            cargopaid
          </h1>
          <h1 className='text-xl lg:text-[30px] xl:text-[40px] font-medium mb-4 font-satoshi'>
            Reset Password
          </h1>
         
          <div className=''>
            {/* {globalError && <ErrorMessage error={globalError} />}{" "} */}
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className='space-y-2'
              >
                {/* <div className='flex md:flex-row flex-col items-center w-full gap-3'> */}
                    {/* New Password */}
                    <FormField
                        control={form.control}
                        name='newPassword'
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>New Password</FormLabel>
                            <FormControl>
                            <div className='relative'>
                                <Input
                                type={showPassword.new ? "text" : "password"}
                                placeholder='Enter new password'
                                {...field}
                                />
                                <button
                                type='button'
                                className='absolute right-3 top-1/2 transform -translate-y-1/2'
                                onClick={() =>
                                    setShowPassword({
                                    ...showPassword,
                                    new: !showPassword.new,
                                    })
                                }
                                >
                                {showPassword.new ? (
                                    <EyeOff className='w-5 h-5 text-gray-500' />
                                ) : (
                                    <Eye className='w-5 h-5 text-gray-500' />
                                )}
                                </button>
                            </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />

                    {/* Confirm Password */}
                    <FormField
                        control={form.control}
                        name='confirmPassword'
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Confirm Password</FormLabel>
                            <FormControl>
                            <div className='relative'>
                                <Input
                                type={showPassword.confirm ? "text" : "password"}
                                placeholder='Confirm new password'
                                {...field}
                                />
                                <button
                                type='button'
                                className='absolute right-3 top-1/2 transform -translate-y-1/2'
                                onClick={() =>
                                    setShowPassword({
                                    ...showPassword,
                                    confirm: !showPassword.confirm,
                                    })
                                }
                                >
                                {showPassword.confirm ? (
                                    <EyeOff className='w-5 h-5 text-gray-500' />
                                ) : (
                                    <Eye className='w-5 h-5 text-gray-500' />
                                )}
                                </button>
                            </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                {/* </div> */}
          
                <div className='w-full mt-5'>
                  {isLoading ? (
                    <Button
                      disabled
                      className='flex items-center justify-center gap-1 w-full'
                      type='submit'
                    >
                      <span>Please wait</span>
                      <Loader2 className='animate-spin' />
                    </Button>
                  ) : (
                    <Button className='w-full' type='submit'>
                      Reset Password
                    </Button>
                  )}
                </div>
              </form>
            </Form>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  </div>
  );
}
