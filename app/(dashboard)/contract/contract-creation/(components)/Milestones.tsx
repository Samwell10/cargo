"use client";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import React, { useEffect, useImperativeHandle } from "react";
import { ChildFormRef } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PlusIcon, TrashIcon } from "lucide-react";

// Zod schema for milestones
const formSchema = z.object({
  milestones: z
    .array(
      z.object({
        description: z.string().min(1, "Description is required"),
      })
    )
    .min(1, "At least one milestone is required"),
});

type MilestonesFormValues = z.infer<typeof formSchema>;
interface MilestonesProps {
  defaultValues: { milestones: { description: string }[] }; // Include 'milestones' as a key here
}
const Milestones = React.forwardRef<ChildFormRef, MilestonesProps>(
  ({ defaultValues }, ref) => {
    const form = useForm<MilestonesFormValues>({
      resolver: zodResolver(formSchema),
      defaultValues: defaultValues || {
        milestones: [
          { description: "" }, // First milestone
          { description: "" }, // Second milestone
        ],
      },
    });

    const {
      control,
      handleSubmit,
      formState: { errors },
    } = form;

    const { fields, append, remove } = useFieldArray({
      control,
      name: "milestones",
    });

    console.log("milestones", defaultValues);
        useEffect(() => {
          if (defaultValues?.milestones) {
            form.setValue("milestones", defaultValues.milestones);
          }
        }, [defaultValues]);

    useImperativeHandle(ref, () => ({
      async validateAndGetData() {
        let isValid = false;
        let values: MilestonesFormValues = form.getValues();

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
      <div className="w-full">
        <Form {...form}>
          <form className="space-y-4">
            {fields.map((field, index) => (
              <FormField
                key={field.id}
                control={control}
                name={`milestones.${index}.description`}
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-3">
                    <FormControl>
                      <Input
                        className="w-full"
                        type="text"
                        placeholder={`Milestone ${index + 1}`}
                        autoComplete="off"
                        {...field}
                      />
                    </FormControl>
                    <Button
                      type="button"
                      variant="ghost"
                      className="text-red-500"
                      onClick={() => remove(index)}
                      disabled={fields.length <= 1}
                    >
                      <TrashIcon className="w-5 h-5" />
                    </Button>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}

            <Button
              type="button"
              variant="secondary"
              className="flex items-center space-x-2"
              onClick={() => append({ description: "" })}
            >
              <PlusIcon className="w-5 h-5" />
              <span>Add Milestone</span>
            </Button>
          </form>
        </Form>
      </div>
    );
  }
);

Milestones.displayName = "Milestones";

export default Milestones;
