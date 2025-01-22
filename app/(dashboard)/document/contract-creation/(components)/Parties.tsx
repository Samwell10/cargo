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

const formSchema = z.object({
  partyA: z.string().min(1, "Party is required"),
  partyB: z.string().min(1, "Party is required"),
});
interface PartiesProps {
  defaultValues?: PartiesFormValues;
}

type PartiesFormValues = z.infer<typeof formSchema>;

const Parties = React.forwardRef<ChildFormRef, PartiesProps>(
  ({ defaultValues }, ref) => {
    const form = useForm<PartiesFormValues>({
      resolver: zodResolver(formSchema),
      defaultValues: defaultValues || {
        partyA: "",
        partyB: "",
      },
    });

    const {
      handleSubmit,
      formState: { errors },
    } = form;

    useImperativeHandle(ref, () => ({
      async validateAndGetData() {
        let isValid = false;
        let values: PartiesFormValues = form.getValues();

        // Call handleSubmit with two callbacks
        await handleSubmit(
          (data) => {
            isValid = true;
            values = data;
          },
          () => {
            isValid = false;
          }
        )();

        // Return what the parent needs
        return { isValid, values, errors };
      },
    }));
    return (
      <div className=" w-full">
        <Form {...form}>
          <form className="space-y-2">
            <FormField
              control={form.control}
              name="partyA"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel className="font-semibold text-base">
                    Party A
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="w-full "
                      type="text"
                      placeholder="party A"
                      autoComplete="off"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="partyB"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel className="font-semibold text-base">
                    Party B
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="w-full "
                      type="text"
                      placeholder="party B"
                      autoComplete="off"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>
      </div>
    );
  }
);

Parties.displayName = "Parties";

export default Parties;
