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
import { useGetContractQuery } from "@/redux/appData";

const formSchema = z.object({
  template: z.string().min(1, "Template is required"),
});

type TemplateSectionFormValues = z.infer<typeof formSchema>;
interface TemplateSectionProps {
  defaultValues?: TemplateSectionFormValues;
}
const TemplateSection = React.forwardRef<ChildFormRef, TemplateSectionProps>(
  ({ defaultValues }, ref) => {
    const form = useForm<TemplateSectionFormValues>({
      resolver: zodResolver(formSchema),
      defaultValues: defaultValues || {
        template: "",
      },
    });

    const { data, isLoading } = useGetContractQuery(undefined);
    console.log(data && data);
    const {
      handleSubmit,
      formState: { errors },
    } = form;

    useImperativeHandle(ref, () => ({
      async validateAndGetData() {
        let isValid = false;
        let values: TemplateSectionFormValues = form.getValues();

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
      <div className=' w-full'>
        <Form {...form}>
          <form className='space-y-2'>
            <FormField
              control={form.control}
              name='template'
              render={({ field }) => (
                <FormItem>
                  <FormLabel className='font-semibold text-base'>
                    Template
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
          </form>
        </Form>
      </div>
    );
  }
);

TemplateSection.displayName = "TemplateSection";

export default TemplateSection;
