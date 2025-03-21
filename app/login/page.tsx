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
import { useLoginMutation } from "@/redux/appData";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
// import Image from "next/image";

export default function SignInPage() {
  const [globalError, setGlobalError] = useState<string>("");
  const [isPasswordVisible, setPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setPasswordVisible((prev) => !prev);
  };

  const router = useRouter();
  const [
    login,
    {
      isLoading: isLoadingLogin,
      isSuccess: isSuccessLogin,
      isError: isErrorLogin,
      error: errorLogin,
      data: dataLogin,
    },
  ] = useLoginMutation();

  const form = useForm<z.infer<typeof signInSchema>>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof signInSchema>) => {
    setGlobalError("");
    try {
      // console.log(values);

      await login(values);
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
    if (isSuccessLogin) {
      toast.success(`Login Successful`);
      console.log(dataLogin);
      if (dataLogin?.data?.user?.kyc_status === "PENDING") {
        router.push("/onboarding/kyc");
      } else {
        router.push("/");
      }
    } else if (isErrorLogin) {
      if ("data" in errorLogin && typeof errorLogin.data === "object") {
        const errorMessage = (errorLogin.data as { message?: string })?.message;
        setGlobalError(errorMessage || "Login failed.");
        toast.error(errorMessage || "Login failed.");
      } else {
        setGlobalError("An unexpected error occurred.");
        toast.error("An unexpected error occurred.");
      }
    }
  }, [isSuccessLogin, isErrorLogin, errorLogin, router]);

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
              Sign In
            </h1>
            <p className='text-sm text-gray-500 dark:text-gray-400 mb-4'>
              Welcome back! Please enter your credentials to continue.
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

                  <FormField
                    control={form.control}
                    name='password'
                    render={({ field }) => (
                      <FormItem className='w-full'>
                        <FormLabel className='font-semibold text-base'>
                          Password
                        </FormLabel>
                        <FormControl>
                          <div className='relative'>
                            <Input
                              className='w-full pr-12' // Adding right padding to make space for the icon
                              type={isPasswordVisible ? "text" : "password"}
                              placeholder='Password'
                              autoComplete='off'
                              {...field}
                            />
                            <button
                              type='button'
                              onClick={togglePasswordVisibility}
                              className='absolute right-3 top-1/2 transform -translate-y-1/2'
                            >
                              {isPasswordVisible ? (
                                <EyeOff className='text-gray-500 w-4 h-4' />
                              ) : (
                                <Eye className='text-gray-500 w-4 h-4' />
                              )}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex justify-end">
                    <a href="/forgot" className="text-base text-gray-500 font-semibold underline cursor-pointer"><p>Forgot Password?</p></a>
                  </div>
                  <div className='w-full mt-5'>
                    {isLoadingLogin ? (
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
                        Sign In
                      </Button>
                    )}
                  </div>
                </form>
              </Form>
            </div>
            
            <p className='mt-4 text-base text-gray-500 text-center'>
              Don&apos;t have an account?{" "}
              <a href='/signup' className='font-semibold underline'>
                Signup
              </a>
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
