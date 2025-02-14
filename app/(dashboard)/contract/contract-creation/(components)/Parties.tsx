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
import { Loader2 } from "lucide-react";
import {
  useLazyGetUserByEmailQuery,
  useUserDetailsByEmailMutation,
} from "@/redux/appData";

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

    const [fetchUser, { data, isLoading, isError }] =
      useLazyGetUserByEmailQuery();

    const [userDetailsByEmail] = useUserDetailsByEmailMutation();
    const [userDetails, setUserDetails] = useState<any>(null);
    const [notFound, setNotFound] = useState(false);

    const {
      handleSubmit,
      formState: { errors },
    } = form;

    // Handle email lookup
    const handleEmailLookup = async () => {
      setUserDetails(null);
      setNotFound(false);
      const email = form.getValues("email");
      if (!email) return;

      const credentials = {
        email: email,
      };
      const response = await userDetailsByEmail(credentials).unwrap();
      console.log(response);
      //   .catch(() => null);
      // if (response) {
      //   console.log(response);
      //   setUserDetails(response);
      // } else {
      //   setNotFound(true);
      // }
    };

    useImperativeHandle(ref, () => ({
      async validateAndGetData() {
        let isValid = false;
        let values: string | null = null;

        await handleSubmit(
          () => {
            isValid = !!userDetails;
            values = userDetails?.id || null;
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
                      Search
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>

        {/* Loading state */}
        {isLoading && (
          <div className='flex justify-center items-center'>
            <Loader2 className='animate-spin' />
          </div>
        )}

        {isError || notFound ? (
          <p className='text-red-500 text-sm'>User not found</p>
        ) : null}

        {/* Display user details */}
        {userDetails && (
          <div className='border rounded-md p-3 bg-gray-100 shadow-md'>
            <p>
              <strong>Company Name:</strong> {userDetails.companyName}
            </p>
            <p>
              <strong>Company Email:</strong> {userDetails.companyEmail}
            </p>
            <p>
              <strong>User ID:</strong> {userDetails.id}
            </p>
          </div>
        )}
      </div>
    );
  }
);

Parties.displayName = "Parties";

export default Parties;
