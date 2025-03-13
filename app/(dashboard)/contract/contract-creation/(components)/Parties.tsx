//@ts-nocheck
"use client";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import React, { useImperativeHandle, useState } from "react";
import { ChildFormRef } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader, Loader2, TriangleAlert } from "lucide-react";
import {
  useLazyGetUserByEmailQuery,
  useUserDetailsByEmailMutation,
} from "@/redux/appData";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { toast } from "sonner";

const formSchema = z.object({
  email: z.string().email("Invalid email format"),
});

interface PartiesProps {
  defaultValues?: PartiesFormValues;
}

type PartiesFormValues = z.infer<typeof formSchema>;

const Parties = React.forwardRef<ChildFormRef, PartiesProps>(
  ({ defaultValues }, ref) => {
    const form = useForm<PartiesFormValues>({
      resolver: zodResolver(formSchema),
      defaultValues: defaultValues || { email: "" },
    });

    const [userDetailsByEmail, { isLoading: isFetchingUser, isError }] =
      useUserDetailsByEmailMutation();
    const [userDetails, setUserDetails] = useState<any>(null);
    const [notFound, setNotFound] = useState(false);

    const {
      handleSubmit,
      formState: { errors },
    } = form;

    // Handle email lookup
    // const handleEmailLookup = async () => {
    //   setUserDetails(null);
    //   setNotFound(false);
    //   const email = form.getValues("email");
    //   if (!email) return;

    //   const credentials = {
    //     email: email,
    //   };
    //   const response = await userDetailsByEmail(credentials)
    //     .unwrap()
    //     .catch(() => null);
    //   if (response) {
    //     console.log(response);
    //     setUserDetails(response?.data);
    //   } else {
    //     setNotFound(true);
    //   }
    // };
    const user = useSelector((state: RootState) => state.user);

    const handleEmailLookup = async () => {
      setUserDetails(null);
      setNotFound(false);
      const email = form.getValues("email");
      if (!email) return;

      const credentials = {
        email: email,
      };
      const response = await userDetailsByEmail(credentials)
        .unwrap()
        .catch(() => null);
      if (response) {
        console.log(response);
        //  setUserDetails(response?.data);

        // Determine role-based logic here
        if (user.role === "CLIENT") {
          // Check if fetched user is an agent
          if (response.data.role === "AGENT") {
            // Valid scenario for client
            console.log("User is an agent, setting as freight_agent");
            setUserDetails({ ...response.data, type: "freight_agent" }); // Modify as needed
          } else {
            toast.error("Error: cannot Add a client");
            console.error("Error: Must be an agent");
            setNotFound(true); // Display appropriate message
          }
        } else if (user.role === "AGENT") {
          // Check if fetched user is a client
          if (response.data.role === "CLIENT") {
            // Valid scenario for agent
            console.log("User is a client, setting as client");
            setUserDetails({ ...response.data, type: "client" }); // Modify as needed
          } else {
            toast.error("Error: cannot Add an agent");

            console.error("Error: Must be a client");
            setNotFound(true); // Display appropriate message
          }
        }
      } else {
        setNotFound(true);
      }
    };

    useImperativeHandle(ref, () => ({
      async validateAndGetData() {
        let isValid = false;
        let values: string | null = null;

        await handleSubmit(
          () => {
            if (userDetails) {
              isValid = true;
              if (user.role === "CLIENT" && userDetails.role === "AGENT") {
                values = { freight_agent: userDetails.id };
              } else if (
                user.role === "AGENT" &&
                userDetails.role === "CLIENT"
              ) {
                values = { client: userDetails.id };
              } else {
                isValid = false; // Prevent invalid role assignments
              }
            }
          },
          () => {
            isValid = false;
          }
        )();

        return { isValid, values, errors };
      },
    }));

    return (
      <div className='w-full space-y-4'>
        <Form {...form}>
          <form className='space-y-2' onSubmit={(e) => e.preventDefault()}>
            <FormField
              control={form.control}
              name='email'
              render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel className='font-semibold text-base'>
                    Enter Email
                  </FormLabel>
                  <div className='flex gap-2'>
                    <FormControl>
                      <Input
                        className='w-full'
                        type='email'
                        placeholder='Enter user email'
                        autoComplete='off'
                        {...field}
                      />
                    </FormControl>
                    <Button type='button' onClick={handleEmailLookup}>
                      {isFetchingUser ? (
                        <div className='flex items-center gap-2'>
                          <Loader className='animate-spin' /> Searching...{" "}
                        </div>
                      ) : (
                        "Search"
                      )}
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>

        {isError || notFound ? (
          <p className='text-red-500 text-sm'>
            {" "}
            <TriangleAlert /> User not found
          </p>
        ) : null}

        {userDetails && (
          <div className='flex items-center space-x-4 p-4 bg-gray-100 shadow-md rounded-lg'>
            {/* Profile Image */}
            <img
              src={userDetails.profile_image}
              alt='Profile'
              className='w-14 h-14 rounded-full border border-gray-300'
            />

            {/* Name and Email */}
            <div className='flex flex-col'>
              <span className='text-lg font-semibold text-gray-900'>
                {userDetails.first_name} {userDetails.last_name}
              </span>
              <span className='text-sm text-gray-600'>{userDetails.email}</span>
            </div>
          </div>
        )}
      </div>
    );
  }
);

Parties.displayName = "Parties";

export default Parties;
