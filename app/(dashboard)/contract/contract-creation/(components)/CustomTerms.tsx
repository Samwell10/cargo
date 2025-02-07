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

const formSchema = z.object({
  terms: z.string().min(1, "terms is required"),
});

type CustomTermsFormValues = z.infer<typeof formSchema>;

interface CustomTermsProps {
  defaultValues?: CustomTermsFormValues;
}
const CustomTerms = React.forwardRef<ChildFormRef, CustomTermsProps>(
  ({ defaultValues }, ref) => {
    const form = useForm<CustomTermsFormValues>({
      resolver: zodResolver(formSchema),
      defaultValues: defaultValues || {
        terms: "",
      },
    });

    const {
      handleSubmit,
      formState: { errors },
    } = form;

    useImperativeHandle(ref, () => ({
      async validateAndGetData() {
        let isValid = false;
        let values: CustomTermsFormValues = form.getValues();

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
              name="terms"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-semibold text-base">
                    Custom Terms
                  </FormLabel>{" "}
                  <Select
                    onValueChange={field.onChange}
                    value={field.value}
                    defaultValue=""
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value="CLIENT">Client</SelectItem>
                        <SelectItem value="AGENT">Agent</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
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

CustomTerms.displayName = "CustomTerms";

export default CustomTerms;
