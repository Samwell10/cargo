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
import {

  Loader2,
  
} from "lucide-react";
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

export default function SignUpPage() {
  const [globalError, setGlobalError] = useState<string>("");
  const [termsAccepted, setTermsAccepted] = useState<boolean>(false);

  const isLoadingRegister = false;

  //   login,
  //   {
  //     isLoading: isLoadingLogin,
  //     isSuccess: isSuccessLogin,
  //     isError: isErrorLogin,
  //     error: errorLogin,
  //   },
  // ] = useLoginMutation();

  const form = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      userType: undefined,
      password: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof signUpSchema>) => {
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
          <h1 className="text-xl lg:text-[40px] font-medium mb-4 font-satoshi">
            Sign Up
          </h1>
          <p className="text-sm text-gray-500 mb-6">
            Lorem ipsum dolor sit amet consectetur. Mattis posuere nisl odio.
          </p>

          <div className="">
            {globalError && <ErrorMessage error={globalError} />}

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-4"
              >
                <div className="flex md:flex-row flex-col items-center w-full gap-3">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem className="w-full">
                        <FormLabel className="font-semibold text-base">
                          Company Name
                        </FormLabel>
                        <FormControl>
                          <Input
                            className="  w-full "
                            type="text"
                            placeholder="Company"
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
                </div>

                <FormField
                  control={form.control}
                  name="userType"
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
                            <SelectItem value="admin">Business</SelectItem>
                            <SelectItem value="user">Agent</SelectItem>
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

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
                    <span className="ml-2 text-base text-gray-700">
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

