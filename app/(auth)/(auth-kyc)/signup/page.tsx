// SignupPage.tsx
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
import { signUpSchema } from "@/lib/zodSchema";
import { useState } from "react";
import ErrorMessage from "@/components/local/errorMessage";
import Link from "next/link";
import PhoneInput from "react-phone-input-international";
import "react-phone-input-international/lib/style.css";
import { useRegisterMutation } from "@/redux/appData";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const [globalError, setGlobalError] = useState<string>("");
  const [termsAccepted, setTermsAccepted] = useState<boolean>(false);
  const router = useRouter();
  const [
    register,
    {
      isLoading: isLoadingRegister,
      // isSuccess: isSuccessRegister,
      // isError: isErrorRegister,
      // error: errorRegister,
    },
  ] = useRegisterMutation();

  const form = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      phone_number: undefined,
      role: undefined,
      name: "",
      address: "",
      password: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof signUpSchema>) => {
    setGlobalError("");
    try {
      console.log(values);
      const credentials = {
        first_name: values.first_name,
        last_name: values.last_name,
        email: values.email,
        phone_number: values.phone_number,
        role: values.role,
        business: { name: values.name, address: values.address },
        password: values.password,
      };

      const response = await register(credentials);
      console.log(response);
      if (response?.data?.status) {
        toast.success(`Registeration Successful`);
        router.push("/login");
      } else {
        toast.error("An unexpected error occurred.");
      }
    } catch (error) {
      toast.error("An unexpected error occurred.");
      setGlobalError("An unexpected error occurred.");
      console.error("An error occurred:", error);
    }
  };

  // React.useEffect(() => {
  //   if (isSuccessRegister) {
  //     toast.success(`Login Successful`, {
  //       position: "top-center",
  //     });
  //   } else if (isErrorRegister) {
  //     if ("data" in errorRegister && typeof errorRegister.data === "object") {
  //       const errorMessage = (errorRegister.data as { message?: string })?.message;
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
  // }, [isSuccessRegister, isErrorRegister, errorRegister, router]);
  const role = form.watch("role");
  return (
    <div className=" w-full">
      <h1 className="text-xl lg:text-[40px] font-medium mb-4 font-satoshi">
        Sign Up
      </h1>
      <p className="text-sm text-gray-500 mb-6">
        Lorem ipsum dolor sit amet consectetur. Mattis posuere nisl odio.
      </p>

      <div className="">
        {globalError && <ErrorMessage error={globalError} />}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="flex md:flex-row flex-col items-center w-full gap-3">
              <FormField
                control={form.control}
                name="first_name"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="font-semibold text-base">
                      First Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        className="w-full "
                        type="text"
                        placeholder="first name"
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
                name="last_name"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="font-semibold text-base">
                      Last Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        className="w-full "
                        type="text"
                        placeholder="last name"
                        autoComplete="off"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex md:flex-row flex-col items-center w-full gap-3">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="font-semibold text-base">
                      Business Email
                    </FormLabel>
                    <FormControl>
                      <Input
                        className="w-full"
                        type="email"
                        placeholder="Business"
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
                name="phone_number"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <PhoneInput
                        value={field.value}
                        onChange={field.onChange}
                        country="ng"
                        // containerClass="w-full"
                        inputClass="bg-red-500"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="role"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-semibold text-base">
                    Role Selection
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

            {role === "CLIENT" && (
              <div className="flex md:flex-row flex-col items-center w-full gap-3">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel className="font-semibold text-base">
                        Business Name
                      </FormLabel>
                      <FormControl>
                        <Input
                          className="w-full "
                          type="text"
                          placeholder="business name"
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
                  name="address"
                  render={({ field }) => (
                    <FormItem className="w-full">
                      <FormLabel className="font-semibold text-base">
                        Business Address
                      </FormLabel>
                      <FormControl>
                        <Input
                          className="w-full "
                          type="text"
                          placeholder="address"
                          autoComplete="off"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            )}

            <div className="flex md:flex-row flex-col items-center w-full gap-3">
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="font-semibold text-base">
                      Password
                    </FormLabel>
                    <FormControl>
                      <Input
                        className=" "
                        type="password"
                        placeholder="Password"
                        autoComplete="off"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="mt-4">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className=" cursor-pointer rounded shadow-sm"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                />
                <span className="ml-2 text-base text-gray-700 dark:text-gray-400">
                  I agree to the{" "}
                  <Link
                    href="/terms-and-conditions"
                    className="font-semibold underline underline-offset-1"
                  >
                    Terms and Conditions
                  </Link>
                </span>
              </label>
            </div>

            <div className="w-full mt-5">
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
                  Sign Up
                </Button>
              )}
            </div>
          </form>
        </Form>
      </div>

      <p className="mt-4 text-base text-gray-500 text-center">
        Have an account?{" "}
        <a href="/login" className="font-semibold underline">
          Login
        </a>
      </p>
    </div>
  );
}
