"use client";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { signInSchema } from "@/lib/zodSchema";
import React, { useState } from "react";
import ErrorMessage from "@/components/local/errorMessage";
import { useForgetPasswordMutation, useLoginMutation } from "@/redux/appData";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
// import Image from "next/image";

const emailSchema = z
.object({
  email: z.string().email("Invalid email address"),
})


export default function ForgotPassword() {
    const [globalError, setGlobalError] = useState<string>("");
    const router = useRouter();
    const [showPassword, setShowPassword] = React.useState({
      current: false,
      new: false,
      confirm: false,
    });
  
    const [forgetPassword, { isLoading, isSuccess, isError, error }] = useForgetPasswordMutation();

    const form = useForm({
        resolver: zodResolver(emailSchema),
        defaultValues: {
        email: "",
        },
    });
    const onSubmit = async (values: z.infer<typeof emailSchema>) => {
        setGlobalError("");
        try {
          // console.log(values);
          const credentials = {
            email: values.email
          };
    
          await forgetPassword(credentials);
        } catch (error) {
          const message =
            (error as { data?: { message?: string } })?.data?.message ||
            "An unexpected error occurred.";
          toast.error(message);
          setGlobalError(message);
          console.error("An error occurred:", error);
        }
    };
    
    React.useEffect(() => {
        if (isSuccess) {
            router.push("/forgot/checkmail");
            toast.success(`Forget Password change Successful`);
        } else if (isError) {
          if ("data" in error && typeof error.data === "object") {
            const errorMessage = (error.data as { message?: string })?.message;
            toast.error(errorMessage || " failed.");
          } else {
            toast.error("An unexpected error occurred.");
          }
        }
    }, [isSuccess, isError, error]);

  return (
    <div className='flex flex-col items-center justify-center h-screen max-w-md mx-auto '>
      <AnimatePresence>
        <motion.div
          key='signInForm' // Make sure key is constant for this component to animate once
          initial={{ opacity: 0, y: 20 }} // Starting animation state
          animate={{ opacity: 1, y: 0 }} // Ending animation state
          transition={{ duration: 1 }} // Transition duration
        >
          <div className='w-full border p-6 rounded-[16px]'>
            {/* <div className=' flex justify-center items-center w-full'>
              <Image
                src='/images/logo-light-removebg-preview.png' // Path to your logo image in the public folder
                alt='Company Logo' // Alt text for your logo
                width={150} // Adjust width as needed
                height={150} // Adjust height as needed
                // layout='intrinsic' // Optional, for intrinsic scaling
                className='dark:hidden object-cover object-bottom w-[200px] h-[120px] '
              />

              <Image
                src='/images/logo-dark.png' // Path to your logo image in the public folder
                alt='Company Logo' // Alt text for your logo
                width={150} // Adjust width as needed
                height={50} // Adjust height as needed
                className=' hidden dark:block' // Optional, for intrinsic scaling
              />
            </div> */}
            <h1 className='text-[24px] font-bold text-[#161616] dark:text-gray-300 font-satoshi mb-5'>
              cargopaid
            </h1>
            <h1 className='text-xl lg:text-[40px] font-medium mb-4 font-satoshi'>
              Forgot Password
            </h1>
            <p className='text-sm text-gray-500 dark:text-gray-400 mb-4'>
              You forgot your password? Please enter your email to continue.
            </p>

            <div className=''>
              {globalError && <ErrorMessage error={globalError} />}

              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className='space-y-4'
                >
                  <FormField
                    control={form.control}
                    name='email'
                    render={({ field }) => (
                      <FormItem className='w-full'>
                        <FormLabel className='font-semibold text-base'>
                          Email
                        </FormLabel>
                        <FormControl>
                          <Input
                            className='w-full'
                            type='email'
                            placeholder='Email'
                            autoComplete='off'
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                
                  <div className='w-full mt-5'>
                    {isLoading ? (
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
                      <Button className='w-full' type='submit'>
                        Forget password
                      </Button>
                    )}
                  </div>

                  <p className='mt-4 text-base text-gray-500 text-center'>
                    Already have an account?{" "}
                    <a href='/login' className='font-semibold underline'>
                      Login
                    </a>
                  </p>
                </form>
              </Form>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
