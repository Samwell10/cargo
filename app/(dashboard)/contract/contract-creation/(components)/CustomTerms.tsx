// "use client";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import {
//   Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { useForm } from "react-hook-form";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import React, { useImperativeHandle, useState } from "react";
// import { ChildFormRef } from "@/lib/types";

// const formSchema = z.object({
//   terms: z.string().min(1, "terms is required"),
// });

// type CustomTermsFormValues = z.infer<typeof formSchema>;

// interface CustomTermsProps {
//   defaultValues?: CustomTermsFormValues;
// }
// const CustomTerms = React.forwardRef<ChildFormRef, CustomTermsProps>(
//   ({ defaultValues }, ref) => {
//     const form = useForm<CustomTermsFormValues>({
//       resolver: zodResolver(formSchema),
//       defaultValues: defaultValues || {
//         terms: "",
//       },
//     });

//     const {
//       handleSubmit,
//       formState: { errors },
//     } = form;

//     useImperativeHandle(ref, () => ({
//       async validateAndGetData() {
//         let isValid = false;
//         let values: CustomTermsFormValues = form.getValues();

//         // Call handleSubmit with two callbacks
//         await handleSubmit(
//           (data) => {
//             isValid = true;
//             values = data;
//           },
//           () => {
//             isValid = false;
//           }
//         )();

//         // Return what the parent needs
//         return { isValid, values, errors };
//       },
//     }));
//     return (
//       <div className=" w-full">
//         <Form {...form}>
//           <form className="space-y-2">
//             <FormField
//               control={form.control}
//               name="terms"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel className="font-semibold text-base">
//                     Custom Terms
//                   </FormLabel>{" "}
//                   <Select
//                     onValueChange={field.onChange}
//                     value={field.value}
//                     defaultValue=""
//                   >
//                     <SelectTrigger>
//                       <SelectValue placeholder="Role" />
//                     </SelectTrigger>
//                     <SelectContent>
//                       <SelectGroup>
//                         <SelectItem value="CLIENT">Client</SelectItem>
//                         <SelectItem value="AGENT">Agent</SelectItem>
//                       </SelectGroup>
//                     </SelectContent>
//                   </Select>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />
//           </form>
//         </Form>
//       </div>
//     );
//   }
// );

// CustomTerms.displayName = "CustomTerms";

// export default CustomTerms;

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
import React, { useImperativeHandle, useState } from "react";
import { ChildFormRef } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, PlusIcon, TrashIcon, TriangleAlert } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGetContractTermsQuery } from "@/redux/appData";

const formSchema = z.object({
  term_ids: z.array(z.string()).optional(),
  custom_terms: z
    .array(
      z.object({
        name: z.string().min(1, "Name is required"),
        description: z.string().min(1, "Description is required"),
      })
    )
    .optional(),
});

type CustomTermsFormValues = z.infer<typeof formSchema>;

interface CustomTermsProps {
  defaultValues?: CustomTermsFormValues;
  predefinedTerms: { id: string; name: string }[];
}

const CustomTerms = React.forwardRef<ChildFormRef, CustomTermsProps>(
  ({ defaultValues }, ref) => {
    const form = useForm<CustomTermsFormValues>({
      resolver: zodResolver(formSchema),
      defaultValues: defaultValues || {
        term_ids: [],
        custom_terms: [],
      },
    });

    const { data, isLoading, isError } =
      useGetContractTermsQuery(undefined);

    const {
      control,
      handleSubmit,
      setValue,
      watch,
      formState: { errors },
    } = form;

    const { fields, append, remove } = useFieldArray({
      control,
      name: "custom_terms",
    });

    useImperativeHandle(ref, () => ({
      async validateAndGetData() {
        let isValid = false;
        let values: CustomTermsFormValues = form.getValues();

        await handleSubmit(
          (data) => {
            isValid = true;
            values = data;
          },
          () => {
            isValid = false;
          }
        )();

        return { isValid, values, errors };
      },
    }));

    // const predefinedTerms = [
    //   { id: "1", name: "Non-Disclosure Agreement" },
    //   { id: "2", name: "Service Level Agreement" },
    //   { id: "3", name: "Payment Terms" },
    //   { id: "4", name: "Confidentiality Agreement" },
    //   { id: "5", name: "Intellectual Property Rights" },
    // ];

    const predefinedTerms = data ? data : [];
    return (
      <div className='w-full'>
        <Form {...form}>
          <form className='space-y-4'>
            {/* Multi-Select Dropdown */}
            {/* <FormField
              control={control}
              name='term_ids'
              render={({ field }) => (
                <FormItem>
                  <FormLabel className='font-semibold text-base'>
                    Select Terms
                  </FormLabel>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder='Select terms' />
                    </SelectTrigger>
                    <SelectContent>
                 

                      {isLoading ? (
                        <div className='flex items-center gap-1 text-xs'>
                          Loading terms
                          <Loader2 className='animate-spin' />
                        </div>
                      ) : isError ? (
                        <div className='flex items-center gap-1 text-xs text-red-500'>
                          Error loading terms
                          <TriangleAlert />
                        </div>
                      ) : data && data?.length > 0 ? (
                        data?.map(
                          (
                            term: { name: string; id: string },
                            index: number
                          ) => (
                            <SelectItem
                              className=''
                              key={index}
                              value={term.id}
                            >
                              {term.name}
                            </SelectItem>
                          )
                        )
                      ) : (
                        <div className='flex items-center gap-1 text-xs'>
                          No terms available
                        </div>
                      )}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            /> */}

            {isLoading ? (
              <Loader2 className='animate-spin' />
            ) : (
              <Test data={predefinedTerms} />
            )}
            {/* Custom Terms */}
            {fields.map((field, index) => (
              <div
                key={field.id}
                className='border p-3 rounded-md flex flex-col space-y-2 relative'
              >
                <FormField
                  control={control}
                  name={`custom_terms.${index}.name`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input
                          type='text'
                          placeholder='Enter term name'
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={control}
                  name={`custom_terms.${index}.description`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <textarea
                          className='w-full p-2 border rounded-md'
                          placeholder='Enter term description'
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type='button'
                  variant='ghost'
                  className='text-red-500 absolute top-2 right-2'
                  onClick={() => remove(index)}
                >
                  <TrashIcon className='w-5 h-5' />
                </Button>
              </div>
            ))}

            {/* Add More Terms Button */}
            <Button
              type='button'
              variant='secondary'
              className='flex items-center space-x-2'
              onClick={() => append({ name: "", description: "" })}
            >
              <PlusIcon className='w-5 h-5' />
              <span>Add More</span>
            </Button>
          </form>
        </Form>
      </div>
    );
  }
);

CustomTerms.displayName = "CustomTerms";

export default CustomTerms;

// const predefinedTerms = [
//   {
//     id: "1",
//     name: "Non-Disclosure Agreement",
//     description: "Protects confidential information.",
//   },
//   {
//     id: "2",
//     name: "Service Level Agreement",
//     description: "Defines service expectations.",
//   },
//   {
//     id: "3",
//     name: "Payment Terms",
//     description: "Outlines payment conditions.",
//   },
// ];

function Test({ data }) {
  const [selectedTerms, setSelectedTerms] = useState<string[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggleSelect = (id: string) => {
    setSelectedTerms((prev) =>
      prev.includes(id) ? prev.filter((termId) => termId !== id) : [...prev, id]
    );
  };

  const toggleExpand = (id: string) => {
    setExpanded((prev) => (prev === id ? null : id));
  };

  return (
    <div className='space-y-3'>
      {data.map((term) => (
        <div key={term.id} className='border p-3 rounded-lg'>
          <div className='flex items-center justify-between'>
            <label className='flex items-center space-x-2'>
              <input
                type='checkbox'
                checked={selectedTerms.includes(term.id)}
                onChange={() => toggleSelect(term.id)}
              />
              <span className='font-semibold'>{term.name}</span>
            </label>
            <button onClick={() => toggleExpand(term.id)}>🔽</button>
          </div>
          {expanded === term.id && (
            <p className='text-gray-600 mt-2'>{term.description}</p>
          )}
        </div>
      ))}
    </div>
  );
}
