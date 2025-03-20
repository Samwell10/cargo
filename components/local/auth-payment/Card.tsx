"use client";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { Loader2 } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import React, { useState } from "react";
import ErrorMessage from "@/components/local/errorMessage";
import { useCreateCardMutation, useUpdateCardMutation } from "@/redux/appData";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Link from "next/link";

const cardSchema = z.object({
  card_holder_name: z.string().min(1, "Cardholder name is required"),
  card_number: z
    .string()
    .min(16, "Card number must be at least 16 digits")
    .max(16, "Card number must not be more than 16 digits"),
  expiry_date: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Invalid expiry date (MM/YY)"),
  cvv: z
    .string()
    .min(3, "CVV must be at least 3 digits")
    .max(4, "CVV must not be more than 4 digits"),
  card_type: z.enum(["VISA", "MASTERCARD", "AMEX", "OTHER"]).default("VISA"),
});

interface CreditCardProps {
  initialData?: {
    id: number;
    card_holder_name: string;
    card_number: string;
    cvv: string;
    card_type: "MASTERCARD" | "VISA" | "AMEX" | "OTHER";
    expiry_date: string;
  };
  onClose: () => void;
  type?: boolean;
}

export default function CreditCardForm({
  initialData,
  onClose,
  type = false,
}: CreditCardProps) {
  const [globalError, setGlobalError] = useState<string>("");
  const router = useRouter();
  const [
    createCard,
    {
      isLoading: isCreatingCard,
      isError: isErrorCard,
      isSuccess: isSuccessCard,
      error: errorCard,
    },
  ] = useCreateCardMutation();

  const [
    updateCard,
    {
      isLoading: isUpdating,
      isError: isErrorUpdating,
      isSuccess: isSuccessUpdating,
      error: errorUpdating,
    },
  ] = useUpdateCardMutation();

  const form = useForm<z.infer<typeof cardSchema>>({
    resolver: zodResolver(cardSchema),
    defaultValues: initialData || {
      card_holder_name: "",
      card_number: "",
      expiry_date: "",
      cvv: "",
      card_type: "VISA",
    },
  });

  const onSubmit = async (values: z.infer<typeof cardSchema>) => {
    setGlobalError("");
    try {
      // console.log(values);
      if (initialData) {
        // Editing an existing bank
        const credentials = {
          ...values,
        };
        await updateCard({ id: initialData.id, credentials });
      } else {
        await createCard(values);
      }
    } catch (error) {
      setGlobalError("An unexpected error occurred.");
      console.error("An error occurred:", error);
    }
  };

  React.useEffect(() => {
    if (isSuccessCard) {
      toast.success("Card added successfully", { position: "top-center" });
      if (!type) router.push("/");
      if (type) onClose();
    } else if (isErrorCard) {
      if ("data" in errorCard && typeof errorCard.data === "object") {
        const errorMessage = (errorCard.data as { message?: string })?.message;
        setGlobalError(errorMessage || "Card addition failed.");
        toast.error(errorMessage || "Card addition failed.", {
          position: "top-center",
        });
      } else {
        setGlobalError("An unexpected error occurred.");
        toast.error("An unexpected error occurred.", {
          position: "top-center",
        });
      }
    }
  }, [isSuccessCard, isErrorCard, errorCard, router]);

  React.useEffect(() => {
    if (isSuccessUpdating) {
      toast.success(`Edited Successfully`, {
        position: "top-center",
      });
      onClose();
    } else if (isErrorUpdating) {
      if ("data" in errorUpdating && typeof errorUpdating.data === "object") {
        const errorMessage = (errorUpdating.data as { message?: string })
          ?.message;
        setGlobalError(errorMessage || "edit failed.");
        toast.error(errorMessage || "edit failed.", {
          position: "top-center",
        });
      } else {
        setGlobalError("An unexpected error occurred.");
        toast.error("An unexpected error occurred.", {
          position: "top-center",
        });
      }
    }
  }, [isSuccessUpdating, isErrorUpdating, errorUpdating]);

  return (
    <div className='w-full'>
      {globalError && <ErrorMessage error={globalError} />}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
          <FormField
            control={form.control}
            name='card_holder_name'
            render={({ field }) => (
              <FormItem>
                <FormLabel className='font-semibold text-base'>
                  Cardholder Name
                </FormLabel>
                <FormControl>
                  <Input
                    type='text'
                    placeholder='John Doe'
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
            name='card_number'
            render={({ field }) => (
              <FormItem>
                <FormLabel className='font-semibold text-base'>
                  Card Number
                </FormLabel>
                <FormControl>
                  <Input
                    type='text'
                    placeholder='1234 5678 9012 3456'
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
            name='expiry_date'
            render={({ field }) => (
              <FormItem>
                <FormLabel className='font-semibold text-base'>
                  Expiry Date (MM/YY)
                </FormLabel>
                <FormControl>
                  <Input
                    type='text'
                    placeholder='09/26'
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
            name='cvv'
            render={({ field }) => (
              <FormItem>
                <FormLabel className='font-semibold text-base'>
                  CVV
                </FormLabel>
                <FormControl>
                  <Input
                    type='text'
                    placeholder='000'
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
            name='card_type'
            render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel className=''>Card Type</FormLabel>{" "}
                <Select
                  onValueChange={field.onChange}
                  value={field.value}
                  defaultValue=''
                >
                  <SelectTrigger>
                    <SelectValue placeholder='select card type' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value='VISA'>VISA</SelectItem>
                      <SelectItem value='MASTERCARD'>MASTERCARD</SelectItem>
                      <SelectItem value='AMEX'>AMEX</SelectItem>
                      <SelectItem value='OTHER'>OTHER</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className='w-full mt-5'>
            {isCreatingCard || isUpdating ? (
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
              <div className='flex w-full gap-5'>
                {!initialData ||
                  (!type && (
                    <Button variant={"outline"} className='w-1/2' type='submit'>
                      <Link href='/'>Skip</Link>
                    </Button>
                  ))}
                <Button className='w-1/2' type='submit'>
                  {initialData ? "Update Card" : "Add Card"}{" "}
                </Button>
              </div>
            )}
          </div>
        </form>
      </Form>
    </div>
  );
}
