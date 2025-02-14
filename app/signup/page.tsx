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
import { Eye, EyeOff, Loader2 } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { signUpSchema } from "@/lib/zodSchema";
import { motion, AnimatePresence } from "framer-motion";

import React, { useState } from "react";
import ErrorMessage from "@/components/local/errorMessage";
import Link from "next/link";
import PhoneInput from "react-phone-input-international";
import "react-phone-input-international/lib/style.css";
import { useRegisterMutation } from "@/redux/appData";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";

export default function SignUpPage() {
  const [globalError, setGlobalError] = useState<string>("");
  const [termsAccepted, setTermsAccepted] = useState<boolean>(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const verificationStatus = searchParams?.get("status");
   const [isPasswordVisible, setPasswordVisible] = useState(false);

   const togglePasswordVisibility = () => {
     setPasswordVisible((prev) => !prev);
   };

  const [
    register,
    {
      isLoading: isLoadingRegister,
      isSuccess: isSuccessRegister,
      isError: isErrorRegister,
      error: errorRegister,
    },
  ] = useRegisterMutation();

  const form = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      phone_number: undefined,
      role: undefined,
      name: "",
      address: "",
      password: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof signUpSchema>) => {
    setGlobalError("");
    try {
      const credentials = {
        first_name: values.first_name,
        last_name: values.last_name,
        email: values.email,
        phone_number: values.phone_number,
        role: values.role,
        password: values.password,
        ...(values.role === "CLIENT" && {
          business: { name: values.name, address: values.address },
        }),
      };

      await register(credentials);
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
    if (isSuccessRegister) {
      toast.success(`Registration Successful`);
      router.push("/signup?status=verification");
    } else if (isErrorRegister) {
      if ("data" in errorRegister && typeof errorRegister.data === "object") {
        const errorMessage = (errorRegister.data as { message?: string })
          ?.message;
        setGlobalError(errorMessage || "Register failed.");
        toast.error(errorMessage || "Register failed.");
      } else {
        setGlobalError("An unexpected error occurred.");
        toast.error("An unexpected error occurred.");
      }
    }
  }, [isSuccessRegister, isErrorRegister, errorRegister, router]);

  if (verificationStatus === "verification") {
    return (
      <div className='flex flex-col items-center justify-center h-screen w-full'>
        <div className='p-6 max-w-md w-full text-center'>
          <h2 className='text-2xl font-bold text-green-600 mb-4'>
            Email Verification Needed
          </h2>
          <p className='text-gray-600 mb-6'>
            We've sent a verification link to your email. Please check your
            inbox (and spam folder) to verify your email and activate your
            account.
          </p>
          <img
            src='/images/email.jpg'
            alt='Email Verification'
            className='w-48 mx-auto mb-6'
          />
          <Button className='w-full' onClick={() => router.push("/login")}>
            Go to Login
          </Button>
        </div>
      </div>
    );
  }
  const role = form.watch("role");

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
              namat technology
            </h1>
            <h1 className='text-xl lg:text-[30px] xl:text-[40px] font-medium mb-4 font-satoshi'>
              Sign Up
            </h1>
            <p className='text-sm text-gray-500 dark:text-gray-400 mb-4'>
              Join us and get started! Sign up to unlock all the features.
            </p>

            <div className=''>
              {globalError && <ErrorMessage error={globalError} />}{" "}
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className='space-y-2'
                >
                  <div className='flex md:flex-row flex-col items-center w-full gap-3'>
                    <FormField
                      control={form.control}
                      name='first_name'
                      render={({ field }) => (
                        <FormItem className='w-full'>
                          <FormLabel className='font-semibold text-base'>
                            First Name
                          </FormLabel>
                          <FormControl>
                            <Input
                              className='w-full '
                              type='text'
                              placeholder='first name'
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
                      name='last_name'
                      render={({ field }) => (
                        <FormItem className='w-full'>
                          <FormLabel className='font-semibold text-base'>
                            Last Name
                          </FormLabel>
                          <FormControl>
                            <Input
                              className='w-full '
                              type='text'
                              placeholder='last name'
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
                      name='email'
                      render={({ field }) => (
                        <FormItem className='w-full'>
                          <FormLabel className='font-semibold text-base'>
                            Business Email
                          </FormLabel>
                          <FormControl>
                            <Input
                              className='w-full'
                              type='email'
                              placeholder='Business'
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
                      name='phone_number'
                      render={({ field }) => (
                        <FormItem className='w-full'>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <PhoneInput
                              value={field.value}
                              onChange={field.onChange}
                              country='ng'
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name='role'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className='font-semibold text-base'>
                          Role Selection
                        </FormLabel>{" "}
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                          defaultValue=''
                        >
                          <SelectTrigger>
                            <SelectValue placeholder='Role' />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectItem value='CLIENT'>Client</SelectItem>
                              <SelectItem value='AGENT'>Agent</SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {role === "CLIENT" && (
                    <div className='flex md:flex-row flex-col items-center w-full gap-3'>
                      <FormField
                        control={form.control}
                        name='name'
                        render={({ field }) => (
                          <FormItem className='w-full'>
                            <FormLabel className='font-semibold text-base'>
                              Business Name
                            </FormLabel>
                            <FormControl>
                              <Input
                                className='w-full '
                                type='text'
                                placeholder='business name'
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
                        name='address'
                        render={({ field }) => (
                          <FormItem className='w-full'>
                            <FormLabel className='font-semibold text-base'>
                              Business Address
                            </FormLabel>
                            <FormControl>
                              <Input
                                className='w-full '
                                type='text'
                                placeholder='address'
                                autoComplete='off'
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  )}
                  <div className='flex md:flex-row flex-col items-center w-full gap-3'>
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
                  </div>
                  <div className='mt-4'>
                    <label className='inline-flex items-center'>
                      <input
                        type='checkbox'
                        className=' cursor-pointer rounded shadow-sm'
                        checked={termsAccepted}
                        onChange={(e) => setTermsAccepted(e.target.checked)}
                      />
                      <span className='ml-2 text-base text-gray-700 dark:text-gray-400'>
                        I agree to the{" "}
                        <Link
                          href='/terms-and-conditions'
                          className='font-semibold underline underline-offset-1'
                        >
                          Terms and Conditions
                        </Link>
                      </span>
                    </label>
                  </div>{" "}
                  <div className='w-full mt-5'>
                    {isLoadingRegister ? (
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
                        Sign Up
                      </Button>
                    )}
                  </div>
                </form>
              </Form>
              <p className='mt-4 text-base text-gray-500 text-center'>
                Have an account?{" "}
                <Link href='/login' className='font-semibold underline'>
                  Login
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
