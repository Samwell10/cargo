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
import React, { useEffect, useImperativeHandle, useState } from "react";
import { ChildFormRef } from "@/lib/types";
import { useGetContractTemplatesQuery } from "@/redux/appData";
import { Loader2, TriangleAlert } from "lucide-react";

const formSchema = z.object({
  contract_template: z.string().min(1, "Contract Template is required"),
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
        contract_template: "",
      },
    });
    const { data, isLoading, isError } =
      useGetContractTemplatesQuery(undefined);

    const {
      handleSubmit,
      formState: { errors },
    } = form;

    useEffect(() => {
      if (defaultValues?.contract_template) {
        form.setValue("contract_template", defaultValues.contract_template);
      }
    }, [defaultValues]);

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
              name='contract_template'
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
                      <SelectValue placeholder='Select template' />
                    </SelectTrigger>
                    <SelectContent className=''>
                      <SelectGroup>
                        {isLoading ? (
                          <div className='flex items-center gap-1 text-xs'>
                            Loading templates
                            <Loader2 className='animate-spin' />
                          </div>
                        ) : isError ? (
                          <div className='flex items-center gap-1 text-xs text-red-500'>
                            Error loading templates
                            <TriangleAlert />
                          </div>
                        ) : data && data?.length > 0 ? (
                          data?.map(
                            (
                              template: { name: string; id: string },
                              index: number
                            ) => (
                              <SelectItem
                                className=''
                                key={index}
                                value={template.id.toString()}
                              >
                                {template.name}
                              </SelectItem>
                            )
                          )
                        ) : (
                          <div className='flex items-center gap-1 text-xs'>
                            No templates available
                          </div>
                        )}
                      </SelectGroup>

                      {/* <SelectGroup>
                        <SelectItem value="CLIENT">Client</SelectItem>
                        <SelectItem value="AGENT">Agent</SelectItem>
                        </SelectGroup> */}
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
