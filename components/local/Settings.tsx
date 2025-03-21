"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  User2,
  Lock,
  Palette,
  MessageSquare,
  ArrowLeft,
  X,
  Eye,
  EyeOff,
  CheckCircle,
  Upload,
  CreditCard,
  Store,
  DollarSign,
  Plus,
  Loader2,
} from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import {
  useChangePasswordMutation,
  useDeleteBankMutation,
  useDeleteCardMutation,
  useForgetPasswordMutation,
  useGetBalanceQuery,
  useGetBankListQuery,
  useGetCardListQuery,
  useUpdateProfileMutation,
} from "@/redux/appData";
import { toast } from "sonner";
import BankAccount from "./auth-payment/BankAccount";
import Withdraw from "./auth-payment/Withdraw";
import CreditCardForm from "./auth-payment/Card";

export function SettingsDrawer({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const isMobile = useIsMobile();

  const [activeTab, setActiveTab] = React.useState(isMobile ? "" : "account");
  const [showSidebar, setShowSidebar] = React.useState(true);

  const sidebarItems = [
    { key: "account", label: "Account", icon: <User2 className='h-4 w-4' /> },
    { key: "password", label: "Password", icon: <Lock className='h-4 w-4' /> },
    // { key: "forgetpassword", label: "Forget Password", icon: <Lock className='h-4 w-4' /> },
    {
      key: "getPaid",
      label: "Get Paid",
      icon: <CreditCard className='h-4 w-4' />,
    },
    {
      key: "billing",
      label: "Billing & Payments",
      icon: <DollarSign className='h-4 w-4' />,
    },
    // {d
    //   key: "appearance",
    //   label: "Appearance",
    //   icon: <Palette className='h-5 w-5' />,
    // },
    // {
    //   key: "integration",
    //   label: "Integration",
    //   icon: <MessageSquare className='h-5 w-5' />,
    // },
  ];

  return (
    <Dialog open={open} onOpenChange={(isOpen) => isOpen && setOpen(isOpen)}>
      <DialogContent
        hideClose
        className='md:max-w-6xl sm:max-w-xl p-0 overflow-hidden min-h-[90vh] h-auto'
      >
        <div
          onClick={() => setOpen(false)}
          className='cursor-pointer absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none'
        >
          <X className='h-4 w-4' />
          <span className='sr-only'>Close</span>
        </div>
        <div className='flex h-full w-full '>
          {/* Sidebar (Hidden on Mobile When in Content View) */}
          <div
            className={`
              w-full md:w-1/4 min-w-[240px] border-r bg-gray-100 dark:bg-[#161616] p-4 space-y-2 transition-all ${
                showSidebar ? "block" : "hidden md:block"
              }
            `}
          >
            <h2 className='text-lg font-semibold text-gray-700 dark:text-gray-300 '>
              Settings
            </h2>
            <div className=''>
              <Separator className='my-5' />{" "}
            </div>
            <div className='space-y-3'>
              {sidebarItems.map((item) => (
                <div
                  key={item.key}
                  className={`text-sm cursor-pointer w-full justify-start flex items-center gap-2 
      ${
        activeTab === item.key
          ? "text-primary font-semibold border rounded-[16px] p-2"
          : "text-black dark:text-white p-2"
      }
    `}
                  onClick={() => {
                    setActiveTab(item.key);
                    setShowSidebar(false);
                  }}
                >
                  {item.icon}
                  {item.label}
                </div>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div
            className={`overflow-y-auto h-[90%] flex-1 p-4 bg-white dark:bg-[#1b1b1b] ${
              showSidebar ? "hidden" : "block"
            } md:block`}
          >
            {/* Back Button (Only on Mobile View) */}

            <Button
              variant='ghost'
              className='mb-4 flex items-center md:hidden'
              onClick={() => {
                setShowSidebar(true);
                setActiveTab("");
              }}
            >
              <ArrowLeft className='h-5 w-5 mr-2' />
              <span>Back</span>
            </Button>
            <div className={`${showSidebar ? "hidden" : "block"} md:block`}>
              {/* Dynamic Content Placeholder */}
              {activeTab === "account" && <ProfileSettings />}
              {activeTab === "password" && <ChangePassword />}
              {/* {activeTab === "forgetpassword" && <ForgetPassword />} */}
              {activeTab === "getPaid" && <GetPaid />}
              {activeTab === "billing" && <Billing />}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Validation Schema
const passwordSchema = z
  .object({
    currentPassword: z.string().min(6, "Current password is required"),
    newPassword: z
      .string()
      .min(8, "New password must be at least 8 characters"),
    confirmPassword: z.string().min(8, "Confirm password is required"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

  const emailSchema = z
  .object({
    email: z.string().email("Invalid email address"),
  })
  

function ChangePassword() {
  const [showPassword, setShowPassword] = React.useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [changePassword, { isLoading, isSuccess, isError, error }] =
    useChangePasswordMutation();

  const form = useForm({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof passwordSchema>) => {
    try {
      // console.log(values);
      const credentials = {
        old_password: values.currentPassword,
        new_password: values.newPassword,
      };

      await changePassword(credentials);
    } catch (error) {
      const message =
        (error as { data?: { message?: string } })?.data?.message ||
        "An unexpected error occurred.";
      toast.error(message);
      console.error("An error occurred:", error);
    }
  };

  React.useEffect(() => {
    if (isSuccess) {
      toast.success(`Password change Successful`);
    } else if (isError) {
      if ("data" in error && typeof error.data === "object") {
        const errorMessage = (error.data as { message?: string })?.message;
        toast.error(errorMessage || " failed.");
      } else {
        toast.error("An unexpected error occurred.");
      }
    }
  }, [isSuccess, isError, error]);

  return (
    <div className='w-[90%] mx-auto h-full bg-white dark:bg-[#1B1B1B] text-black dark:text-white p-4 rounded-[16px]'>
      <h2 className='text-[18px] font-semibold text-gray-600 dark:text-gray-400 '>
        Settings /{" "}
        <span className='font-semibold text-gray-900 dark:text-gray-200'>
          Change Password
        </span>
      </h2>
      <Separator className='my-5' />
      {/* <h2 className='text-xl font-semibold text-gray-900 dark:text-gray-200 mb-4'>
        Change Password
      </h2> */}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
          {/* Current Password */}
          <FormField
            control={form.control}
            name='currentPassword'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Current Password</FormLabel>
                <FormControl>
                  <div className='relative'>
                    <Input
                      type={showPassword.current ? "text" : "password"}
                      placeholder='Enter current password'
                      {...field}
                    />
                    <button
                      type='button'
                      className='absolute right-3 top-1/2 transform -translate-y-1/2'
                      onClick={() =>
                        setShowPassword({
                          ...showPassword,
                          current: !showPassword.current,
                        })
                      }
                    >
                      {showPassword.current ? (
                        <EyeOff className='w-5 h-5 text-gray-500' />
                      ) : (
                        <Eye className='w-5 h-5 text-gray-500' />
                      )}
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* New Password */}
          <FormField
            control={form.control}
            name='newPassword'
            render={({ field }) => (
              <FormItem>
                <FormLabel>New Password</FormLabel>
                <FormControl>
                  <div className='relative'>
                    <Input
                      type={showPassword.new ? "text" : "password"}
                      placeholder='Enter new password'
                      {...field}
                    />
                    <button
                      type='button'
                      className='absolute right-3 top-1/2 transform -translate-y-1/2'
                      onClick={() =>
                        setShowPassword({
                          ...showPassword,
                          new: !showPassword.new,
                        })
                      }
                    >
                      {showPassword.new ? (
                        <EyeOff className='w-5 h-5 text-gray-500' />
                      ) : (
                        <Eye className='w-5 h-5 text-gray-500' />
                      )}
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Confirm Password */}
          <FormField
            control={form.control}
            name='confirmPassword'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm Password</FormLabel>
                <FormControl>
                  <div className='relative'>
                    <Input
                      type={showPassword.confirm ? "text" : "password"}
                      placeholder='Confirm new password'
                      {...field}
                    />
                    <button
                      type='button'
                      className='absolute right-3 top-1/2 transform -translate-y-1/2'
                      onClick={() =>
                        setShowPassword({
                          ...showPassword,
                          confirm: !showPassword.confirm,
                        })
                      }
                    >
                      {showPassword.confirm ? (
                        <EyeOff className='w-5 h-5 text-gray-500' />
                      ) : (
                        <Eye className='w-5 h-5 text-gray-500' />
                      )}
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className='w-full mt-5'>
            {isLoading ? (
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
              <Button className='w-full' type='submit'>
                Change password
              </Button>
            )}
          </div>
        </form>
      </Form>
    </div>
  );
}

function ForgetPassword() {
  const [showPassword, setShowPassword] = React.useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [forgetPassword, { isLoading, isSuccess, isError, error }] =
    useForgetPasswordMutation();

  const form = useForm({
    resolver: zodResolver(emailSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof emailSchema>) => {
    try {
      // console.log(values);
      const credentials = {
        email: values.email
      };

      await forgetPassword(credentials);
    } catch (error) {
      const message =
        (error as { data?: { message?: string } })?.data?.message ||
        "An unexpected error occurred.";
      toast.error(message);
      console.error("An error occurred:", error);
    }
  };

  React.useEffect(() => {
    if (isSuccess) {
      toast.success(`Forget Password change Successful`);
    } else if (isError) {
      if ("data" in error && typeof error.data === "object") {
        const errorMessage = (error.data as { message?: string })?.message;
        toast.error(errorMessage || " failed.");
      } else {
        toast.error("An unexpected error occurred.");
      }
    }
  }, [isSuccess, isError, error]);

  return (
    <div className='w-[90%] mx-auto h-full bg-white dark:bg-[#1B1B1B] text-black dark:text-white p-4 rounded-[16px]'>
      <h2 className='text-[18px] font-semibold text-gray-600 dark:text-gray-400 '>
        Settings /{" "}
        <span className='font-semibold text-gray-900 dark:text-gray-200'>
          Forget Password
        </span>
      </h2>
      <Separator className='my-5' />
      {/* <h2 className='text-xl font-semibold text-gray-900 dark:text-gray-200 mb-4'>
        Change Password
      </h2> */}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
          {/* Current Password */}
          <FormField
            control={form.control}
            name='email'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <div className='relative'>
                    <Input
                      type='email'
                      placeholder='Enter Email'
                      {...field}
                    />
                    
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className='w-full mt-5'>
            {isLoading ? (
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
              <Button className='w-full' type='submit'>
                Forget password
              </Button>
            )}
          </div>
        </form>
      </Form>
    </div>
  );
}
const profileSchema = z
  .object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    address: z.string().optional(), // Initially optional
    name: z.string().optional(), // Initially optional
    role: z.string().min(1, "role is required"),
    phoneNumber: z.string().optional(),
    // profileImage: z
    //   .any()
    //   .refine(
    //     (file) => {
    //       // Ensure file is valid
    //       return file && typeof file === "object" && file.size !== undefined;
    //     },
    //     {
    //       message: "Please upload a valid file",
    //     }
    //   )
    //   .refine((file) => file && file.size <= 2 * 1024 * 1024, {
    //     message: "File size must not exceed 2MB",
    //   })
    //   .optional(),
  })
  .refine((data) => data.role === "AGENT" || !!data.address?.trim(), {
    message: "Address is required for clients",
    path: ["address"], // Attach error to "address" field
  })
  .refine((data) => data.role === "AGENT" || !!data.name?.trim(), {
    message: "Business name is required for clients",
    path: ["name"], // Attach error to "name" field
  });

function ProfileSettings() {
  const [preview, setPreview] = React.useState<string | null>(null);
  const [showPhoneInput, setShowPhoneInput] = React.useState(false);
  const [uploadedFile, setUploadedFile] = React.useState<File | null>(null);
  const user = useSelector((state: RootState) => state.user);
  console.log("user", user);

  const form = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: user.first_name || "",
      lastName: user.last_name || "",
      phoneNumber: user.phone_number || "",
      profileImage: user.profile_image || null,
      address: Array.isArray(user.business) ? user.business[0]?.address || "" : user.business?.address || "",
      name: Array.isArray(user.business) ? user.business[0]?.name || "" : "",
      role: user.role, // Add role here
    },
  });

  const [updateProfile, { isSuccess, isLoading, isError, error }] =
    useUpdateProfileMutation();

  React.useEffect(() => {
    form.reset({
      firstName: user.first_name || "",
      lastName: user.last_name || "",
      phoneNumber: user.phone_number || "",
      profileImage: user.profile_image || null,
      address: Array.isArray(user.business) ? user.business[0]?.address || "" : user.business?.address || "",
      name: Array.isArray(user.business) ? user.business[0]?.name || "" : user.business?.name || "",
      role: user.role,
    });
  }, [user, form]);

  const onSubmit = async (values: z.infer<typeof profileSchema>) => {
    try {
      // const formData = new FormData();
      // formData.append("first_name", values.firstName);
      // formData.append("last_name", values.lastName);
      // formData.append("phone_number", values.phoneNumber || "");
      // formData.append("role", user.role);

      // if (user.role === "CLIENT") {
      //   formData.append("business[name]", values.name || "");
      //   formData.append("business[address]", values.address || "");
      // }
      // if (uploadedFile) {
      //   formData.append("profileImage", uploadedFile); // Send file
      // }

      const credentials = {
        first_name: values.firstName,
        last_name: values.lastName,
        phone_number: values.phoneNumber,
        ...(values.role === "CLIENT" && {
          business: { name: values.name, address: values.address },
        }),
      };

      await updateProfile(credentials);
    } catch (error) {
      const message =
        (error as { data?: { message?: string } })?.data?.message ||
        "An unexpected error occurred.";
      toast.error(message);
      console.error("An error occurred:", error);
    }
  };

  React.useEffect(() => {
    if (isSuccess) {
      toast.success(`Profile update Successful`);
    } else if (isError) {
      if ("data" in error && typeof error.data === "object") {
        const errorMessage = (error.data as { message?: string })?.message;
        toast.error(errorMessage || " failed.");
      } else {
        toast.error("An unexpected error occurred.");
      }
    }
  }, [isSuccess, isError, error]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPreview(imageUrl);
      setUploadedFile(file);
    }
  };

  return (
    <div className='w-[90%] mx-auto h-full bg-white dark:bg-[#1B1B1B] text-black dark:text-white p-4 rounded-[16px]'>
      <h2 className='text-[18px] font-semibold text-gray-600 dark:text-gray-400 '>
        Settings /{" "}
        <span className='font-semibold text-gray-900 dark:text-gray-200'>
          Profile Settings
        </span>
      </h2>
      <Separator className='my-5' />

      {/*<h2 className='text-xl font-semibold text-[#1f1f1f] dark:text-gray-200 mb-4'>
        Profile Settings
      </h2>*/}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4 mt-6'>
          <div className='flex items-center space-x-4'>
            {preview ? (
              <img
                src={preview}
                alt='Profile Preview'
                className='w-16 h-16 rounded-full object-cover'
              />
            ) : (
              <div className='w-16 h-16 bg-pink-300 text-white flex items-center justify-center rounded-full'>
                IC
              </div>
            )}

            <Button
              asChild
              variant='outline'
              className='flex items-center gap-2'
            >
              <label className='cursor-pointer'>
                <Upload className='h-4 w-4' />
                Upload photo
                <input
                  type='file'
                  className='hidden'
                  accept='image/*'
                  onChange={handleImageUpload}
                />
              </label>
            </Button>
          </div>
          {/* First Name & Last Name */}
          <div className='grid grid-cols-2 gap-4'>
            <FormField
              control={form.control}
              name='firstName'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First name</FormLabel>
                  <FormControl>
                    <Input placeholder='Enter first name' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='lastName'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Last name</FormLabel>
                  <FormControl>
                    <Input placeholder='Enter last name' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <p className='text-sm text-gray-500 dark:text-gray-400'>
            Use your first and last name as they appear on your
            government-issued ID.
          </p>

          {/* Email (Display Only) */}
          <div className='border p-3 rounded-md flex items-center justify-between bg-gray-100 dark:bg-[#1f1f1f]'>
            <div>
              <p className='text-sm text-gray-600 dark:text-gray-300'>Email</p>
              <p className='font-medium text-gray-900 dark:text-gray-200'>
                {user.email}
              </p>
            </div>
            <div className='flex items-center space-x-2 text-green-600'>
              <CheckCircle className='h-4 w-4' />
              <span>Verified</span>
            </div>
          </div>

          <FormField
            control={form.control}
            name='phoneNumber'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone</FormLabel>

                <FormControl>
                  <Input placeholder='Enter phone number' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {user.role === "CLIENT" && (
            <div className='flex md:flex-row flex-col items-center w-full gap-3'>
              <FormField
                control={form.control}
                name='name'
                render={({ field }) => (
                  <FormItem className='w-full'>
                    <FormLabel className='font-semibold text-base'>
                      Business Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        className='w-full '
                        type='text'
                        placeholder='business name'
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
                name='address'
                render={({ field }) => (
                  <FormItem className='w-full'>
                    <FormLabel className='font-semibold text-base'>
                      Business Address
                    </FormLabel>
                    <FormControl>
                      <Input
                        className='w-full '
                        type='text'
                        placeholder='address'
                        autoComplete='off'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          )}

          <div className='w-full mt-5'>
            {isLoading ? (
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
              <Button className='w-full' type='submit'>
                update profile
              </Button>
            )}
          </div>
        </form>
      </Form>
    </div>
  );
}

function GetPaid() {
  const [hasWithdrawalHistory, setHasWithdrawalHistory] = React.useState(true);
  const [selectedBank, setSelectedBank] = React.useState(null);
  const [isEditOpen, setIsEditOpen] = React.useState(false);
  const [isAddOpen, setIsAddOpen] = React.useState(false);
  const [isWithdrawOpen, setIsWithdrawOpen] = React.useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);
  const [bankToDelete, setBankToDelete] = React.useState("");
  const {data:balance, isLoading, isError} = useGetBalanceQuery(undefined);
  console.log("balance", balance)
  const {
    data,
    isLoading: isLoadingBank,
    isError: isErrorBank,
  } = useGetBankListQuery(undefined);
  const hasPaymentMethod = data && data.length > 0;
  const [deleteBank, { isLoading: isDeleting }] = useDeleteBankMutation();
  // console.log("d", data && data)
  const handleEdit = (bank: any) => {
    setSelectedBank(bank);
    setIsEditOpen(true);
  };

  const handleAdd = () => {
    setIsAddOpen(true);
  };

  const handleWithdraw = () => {
    setIsWithdrawOpen(true);
  };

  // Open delete modal
  const handleDelete = (id: string) => {
    setBankToDelete(id);
    setIsDeleteOpen(true);
  };

  // Confirm delete
  const confirmDelete = async () => {
    try {
      await deleteBank(bankToDelete);
      toast.success("Bank deleted successfully!");
      setIsDeleteOpen(false);
    } catch (error) {
      toast.error("Failed to delete bank.");
    }
  };
  // console.log("g", data && data);

  return (
    <div className='w-[90%] mx-auto h-full bg-white dark:bg-[#1B1B1B] text-black dark:text-white p-4 rounded-[16px]'>
      <h2 className='text-[18px] font-semibold text-gray-600 dark:text-gray-400'>
        Settings /{" "}
        <span className='font-semibold text-gray-900 dark:text-gray-200'>
          Get Paid
        </span>
      </h2>
      <Separator className='my-5' />
      <div className='flex flex-col gap-3'>
        <div className='flex flex-col gap-3 lg:flex-row w-full'>
          <div className='w-full border rounded-[16px] p-5 bg-white dark:bg-[#1F1F1F] text-black dark:text-white'>
            <div className='flex flex-col gap-1'>
              <h2 className='text-base font-semibold'>Available Balance</h2>
              <h2 className='text-primary text-[20px] font-satoshi font-semibold'>
                  ${balance?.data?.balance ? new Intl.NumberFormat('en-US', { style: 'decimal', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(balance.data.balance) : '0.00'}
              </h2>
              <p className='text-sm'>+$0.00 pending</p>

              {hasPaymentMethod ? (
                // When the user has a payment method, show the Get Paid Now button.
                <Button onClick={() => handleWithdraw()} className='w-1/3 mt-4'>
                  Get Paid Now
                </Button>
              ) : (
                // Otherwise, prompt the user to add a withdrawal method.
                <div className='bg-gray-200 dark:bg-[#2B2B2B] flex flex-col items-center gap-2 rounded-[16px] p-5 mt-4'>
                  <h2 className='font-satoshi text-2xl text-center'>
                    To withdraw earnings, first you need to set up a withdrawal
                    method.
                  </h2>
                  <p>
                    It may take up to 3 days to activate your withdrawal method.
                  </p>
                  <Button onClick={() => handleAdd()} className='w-1/3 mt-4'>
                    Add Method
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className=' w-full border rounded-[16px] p-5 bg-white dark:bg-[#1F1F1F] text-black dark:text-white '>
          <div className='flex flex-col gap-1'>
            <div className='flex items-center justify-between'>
              <h2 className='text-base font-semibold'>Withdrawal Methods</h2>
              {!hasPaymentMethod && (
                <Button onClick={() => handleAdd()} variant='outline'>
                  Add Bank
                </Button>
              )}
            </div>
            <div className='overflow-y-auto max-h-[140px]'>
              {hasPaymentMethod ? (
                data?.map((bank: any, index: number) => {
                  const lastFourDigits = bank.account_number.slice(-4);
                  const isPreferred = index === 0; // First bank is "preferred"

                  return (
                    <div key={bank.id} className='border p-3 rounded-lg mb-2'>
                      <div className='flex items-center justify-between'>
                        <div className='flex items-center gap-3'>
                          <Store className='w-8 h-8' />
                          <p>
                            {bank.bank_name} - Bank account ending with{" "}
                            <span className='font-bold'>{lastFourDigits}</span>
                          </p>
                          {isPreferred && (
                            <p className='border rounded-[16px] px-2 py-1 text-gray-500 text-sm'>
                              preferred
                            </p>
                          )}
                        </div>
                        <div className='flex items-center gap-3'>
                          <Button
                            variant='ghost'
                            size='sm'
                            className='text-primary'
                            onClick={() => handleEdit(bank)}
                          >
                            Edit
                          </Button>
                          <Button
                            variant='ghost'
                            size='sm'
                            className='text-red-500'
                            onClick={() => handleDelete(bank.id)}
                          >
                            Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <h2 className='text-base'>
                  You haven't set up any withdrawal methods yet
                </h2>
              )}
            </div>
          </div>
        </div>
      </div>
      {isEditOpen && selectedBank && (
        <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
          <DialogContent>
            <DialogHeader>Edit Bank Account</DialogHeader>
            <BankAccount
              initialData={selectedBank}
              onClose={() => setIsEditOpen(false)}
            />
          </DialogContent>
        </Dialog>
      )}

      {isAddOpen && (
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogContent>
            <DialogHeader>Add Bank Account</DialogHeader>
            <BankAccount
              initialData={undefined}
              onClose={() => setIsAddOpen(false)}
              type
            />
          </DialogContent>
        </Dialog>
      )}

      {/* Delete Confirmation Dialog */}
      {isDeleteOpen && (
        <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <DialogContent>
            <DialogHeader>Are you sure?</DialogHeader>
            <p className='text-gray-500'>
              This action cannot be undone. Do you want to delete this bank
              account?
            </p>
            <DialogFooter>
              <Button variant='ghost' onClick={() => setIsDeleteOpen(false)}>
                No
              </Button>
              <Button
                variant='destructive'
                onClick={confirmDelete}
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting..." : "Yes, delete"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {isWithdrawOpen && (
        <Dialog open={isWithdrawOpen} onOpenChange={setIsWithdrawOpen}>
          <DialogContent>
            <DialogHeader>Withdraw</DialogHeader>
            <Withdraw
              banks={data}
              onClose={() => setIsWithdrawOpen(false)}
              isLoadingBank={isLoadingBank}
              isErrorBank={isErrorBank}
            />
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

function Billing() {
  // This state determines whether the user has set up a payment method.
  const [selectedCard, setSelectedCard] = React.useState(null);
  const [isEditOpen, setIsEditOpen] = React.useState(false);
  const [isAddOpen, setIsAddOpen] = React.useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);
  const [cardToDelete, setCardToDelete] = React.useState("");

  const {
    data,
    isLoading: isLoadingCard,
    isError: isErrorCard,
  } = useGetCardListQuery(undefined);
  const hasBillingMethod = data && data.length > 0;
  const [deleteCard, { isLoading: isDeleting }] = useDeleteCardMutation();
  console.log("d", data && data);
  const handleEdit = (card: any) => {
    setSelectedCard(card);
    setIsEditOpen(true);
  };

  const handleAdd = () => {
    setIsAddOpen(true);
  };

  // Open delete modal
  const handleDelete = (id: string) => {
    setCardToDelete(id);
    setIsDeleteOpen(true);
  };

  // Confirm delete
  const confirmDelete = async () => {
    try {
      await deleteCard(cardToDelete);
      toast.success("Card deleted successfully!");
      setIsDeleteOpen(false);
    } catch (error) {
      toast.error("Failed to delete card.");
    }
  };
  // console.log("g", data && data);

  return (
    <div className='w-[90%] mx-auto h-full bg-white dark:bg-[#1B1B1B] text-black dark:text-white p-4 rounded-[16px]'>
      <h2 className='text-[18px] font-semibold text-gray-600 dark:text-gray-400'>
        Settings /{" "}
        <span className='font-semibold text-gray-900 dark:text-gray-200'>
          Billing & Payments
        </span>
      </h2>
      <Separator className='my-5' />
      <div className='flex flex-col gap-3'>
        <div className=' w-full border rounded-[16px] p-5 bg-white dark:bg-[#1F1F1F] text-black dark:text-white'>
          <div className='flex flex-col gap-1'>
            <h2 className='text-base font-semibold'>Manage Billing Methods</h2>
            {hasBillingMethod && (
              <>
                <p className='text-sm text-gray-600'>
                  Add, update or remove your billing methods.
                </p>
                <h2 className='text-sm text-gray-500 my-2'>
                  Your primary billing method is used for all recurring payments
                </h2>
              </>
            )}
            {hasBillingMethod ? (
              data?.map((card: any, index: number) => {
                const lastFourDigits = card.card_number.slice(-4);
                const isPreferred = index === 0;

                return (
                  <div key={index}>
                    <span className=''>
                      {isPreferred && (
                        <h2 className='text-base font-bold mt-3'>Primary</h2>
                      )}
                    </span>
                    <div className='flex items-center justify-between'>
                      <div className='flex items-center gap-3'>
                        <CreditCard className='w-5 h-5' />{" "}
                        <p className=''>
                          {card.card_type} ending with{" "}
                          <span className='font-bold'>{lastFourDigits}</span>
                        </p>{" "}
                      </div>
                      <div className='flex items-center gap-3'>
                        <Button
                          variant='ghost'
                          size='sm'
                          className='text-primary'
                          onClick={() => handleEdit(card)}
                        >
                          Edit
                        </Button>
                        <Button
                          variant='ghost'
                          size='sm'
                          className='text-red-500'
                          onClick={() => handleDelete(card.id)}
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <>
                <h2 className='font-satoshi text-base '>
                  You haven&apos;t set up any billing methods yet. Your billing
                  method will be charged only when your available balance from
                  cargopaid earnings is not sufficient to pay for services.
                </h2>
              </>
            )}

            <Button
              onClick={() => handleAdd()}
              className='text-primary w-[23%]'
              variant={"ghost"}
            >
              <Plus className='' /> Add Billing method
            </Button>
          </div>
        </div>{" "}
      </div>

      {isEditOpen && selectedCard && (
        <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
          <DialogContent>
            <DialogHeader>Edit Card</DialogHeader>
            <CreditCardForm
              initialData={selectedCard}
              onClose={() => setIsEditOpen(false)}
            />
          </DialogContent>
        </Dialog>
      )}

      {isAddOpen && (
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogContent>
            <DialogHeader>Add Card</DialogHeader>
            <CreditCardForm
              initialData={undefined}
              onClose={() => setIsAddOpen(false)}
              type
            />
          </DialogContent>
        </Dialog>
      )}

      {/* Delete Confirmation Dialog */}
      {isDeleteOpen && (
        <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <DialogContent>
            <DialogHeader>Are you sure?</DialogHeader>
            <p className='text-gray-500'>
              This action cannot be undone. Do you want to delete this card?
            </p>
            <DialogFooter>
              <Button variant='ghost' onClick={() => setIsDeleteOpen(false)}>
                No
              </Button>
              <Button
                variant='destructive'
                onClick={confirmDelete}
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting..." : "Yes, delete"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
