// SignupPage.tsx
"use client";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { CalendarIcon, CircleHelp, Loader2 } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { cardSchema } from "@/lib/zodSchema";
import { useState } from "react";
import ErrorMessage from "@/components/local/errorMessage";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";


export default function Card() {
  const [globalError, setGlobalError] = useState<string>("");

  const isLoadingRegister = false;

  //   login,
  //   {
  //     isLoading: isLoadingLogin,
  //     isSuccess: isSuccessLogin,
  //     isError: isErrorLogin,
  //     error: errorLogin,
  //   },
  // ] = useLoginMutation();

  const form = useForm<z.infer<typeof cardSchema>>({
    resolver: zodResolver(cardSchema),
    defaultValues: {
      name: "",
      cardNumber: "",
      cvv: "",
      expiryDate: undefined,
    },
  });

  const onSubmit = async (values: z.infer<typeof cardSchema>) => {
    setGlobalError("");
    try {
      console.log(values);

      // await login(credentials);
    } catch (error) {
      // toast.error("An unexpected error occurred.");
      setGlobalError("An unexpected error occurred.");
      console.error("An error occurred:", error);
    }
  };

  // React.useEffect(() => {
  //   if (isSuccessLogin) {
  //     toast.success(`Login Successful`, {
  //       position: "top-center",
  //     });
  //   } else if (isErrorLogin) {
  //     if ("data" in errorLogin && typeof errorLogin.data === "object") {
  //       const errorMessage = (errorLogin.data as { message?: string })?.message;
  //       setGlobalError(errorMessage || "Login failed.");
  //       toast.error(errorMessage || "Login failed.", {
  //         position: "top-center",
  //       });
  //     } else {
  //       setGlobalError("An unexpected error occurred.");
  //       toast.error("An unexpected error occurred.", {
  //         position: "top-center",
  //       });
  //     }
  //   }
  // }, [isSuccessLogin, isErrorLogin, errorLogin, router]);

  return (
    <div className=" w-full">
      <div className="">
        {globalError && <ErrorMessage error={globalError} />}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel className="font-semibold text-base">
                    Name on Card{" "}
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="  w-full "
                      type="text"
                      placeholder="JOhn doe"
                      autoComplete="off"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />{" "}
            <FormField
              control={form.control}
              name="cardNumber"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel className="font-semibold text-base">
                    Credit Card Number
                  </FormLabel>
                  <FormControl>
                    <Input
                      className="  w-full "
                      type="number"
                      placeholder="0948736783"
                      autoComplete="off"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex items-center lg:flex-row flex-col gap-5 w-full">
              <FormField
                control={form.control}
                name="expiryDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col w-full">
                    <FormLabel className="mb-[5px] text-base font-semibold">Expiry Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl className="bg-transparent hover:bg-transparent">
                          <Button
                            variant={"outline"}
                            className={cn(
                              "text-left font-normal rounded-[12px]",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date < new Date()}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>

                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="cvv"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="font-semibold text-base flex gap-2 items-center">
                      CVV <CircleHelp className="w-4 h-4" />{" "}
                    </FormLabel>
                    <FormControl>
                      <Input
                        className="  w-full "
                        type="text"
                        placeholder="0948736783"
                        autoComplete="off"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />{" "}
            </div>
            <div className="w-full mt-10">
              {isLoadingRegister ? (
                <Button
                  disabled
                  className="flex items-center justify-center gap-1 w-full"
                  type="submit"
                >
                  {" "}
                  <span>Please wait</span>
                  <Loader2 className="animate-spin" />
                </Button>
              ) : (
                <Button className="w-full" type="submit">
                  Continue
                </Button>
              )}
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
