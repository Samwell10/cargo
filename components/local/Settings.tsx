// "use client";

// import * as React from "react";
// import { Lock, User2, X } from "lucide-react";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Button } from "@/components/ui/button";
// import { Copy } from "lucide-react";
// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";

// export function SettingsDrawer({
//   open,
//   setOpen,
// }: {
//   open: boolean;
//   setOpen: (open: boolean) => void;
// }) {
//   return (
//     <Dialog open={open} onOpenChange={(isOpen) => isOpen && setOpen(isOpen)}>
//       <DialogContent hideClose className='sm:max-w-md'>
//         <div
//           onClick={() => setOpen(false)}
//           className='cursor-pointer absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none'
//         >
//           <X className='h-4 w-4' />
//           <span className='sr-only'>Close</span>
//         </div>
//         <DialogHeader>
//           <DialogTitle className='sr-only'>Settings</DialogTitle>
//         </DialogHeader>
//         <div className='flex items-center space-x-2'>
//           <SettingsSidebar />
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// }

// function SettingsSidebar() {
//   return (
//     <Tabs defaultValue='account' className='w-[400px]'>
//       <TabsList className='grid w-1/4 grid-cols-1 gap-2 bg-transparent shadow-none'>
//         <TabsTrigger
//           className=' data-[state=active]:bg-gray-400 data-[state=active]:text-white data-[state=active]:shadow-none'
//           value='account'
//         >
//           <User2 className='h-5 w-5 mr-2' />
//           Account
//         </TabsTrigger>
//         <TabsTrigger
//           className='data-[state=active]:bg-gray-400 data-[state=active]:text-white data-[state=active]:shadow-none'
//           value='password'
//         >
//           <Lock className='h-5 w-5 mr-2' />
//            Password
//         </TabsTrigger>
//       </TabsList>
//       <TabsContent value='account'>
//         Make changes to your account here.
//       </TabsContent>
//       <TabsContent value='password'>Change your password here.</TabsContent>
//     </Tabs>
//   );
// }

"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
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
import { Separator } from "../ui/separator";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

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
    // {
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
          : "text-black dark:text-white"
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
            className={`overflow-y-auto h-auto flex-1 p-4 bg-white dark:bg-[#1b1b1b] ${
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
              {activeTab === "account" && (
                <ProfileSettings  />
              )}
              {activeTab === "password" && <ChangePassword />}
              {activeTab === "appearance" && (
                <SettingsPlaceholder title='Appearance Customization' />
              )}
              {activeTab === "integration" && (
                <SettingsPlaceholder title='Chat Integration' />
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** Placeholder Component */
function SettingsPlaceholder({ title }: { title: string }) {
  return (
    <div>
      <h2 className='text-xl font-semibold text-[#1f1f1f] dark:text-gray-200'>
        {title}
      </h2>
      <p className='text-sm text-gray-600 dark:text-gray-400'>
        Settings content goes here...
      </p>
    </div>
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

function ChangePassword() {
  const [showPassword, setShowPassword] = React.useState({
    current: false,
    new: false,
    confirm: false,
  });

  const form = useForm({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (values: any) => {
    console.log("Password Change Request:", values);
    alert("Password changed successfully!");
  };

  return (
    <div className='w-[90%] mx-auto h-full '>
      <h2 className='text-[18px] font-semibold text-gray-600 dark:text-gray-400 '>
        Settings /{" "}
        <span className='font-semibold text-gray-900 dark:text-gray-200'>
          Change Password
        </span>
      </h2>
      <Separator className='my-5' />
      <h2 className='text-xl font-semibold text-gray-900 dark:text-gray-200 mb-4'>
        Change Password
      </h2>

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

          {/* Change Password Button */}
          <Button type='submit' className='w-full'>
            Change Password
          </Button>
        </form>
      </Form>
    </div>
  );
}

const profileSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  name: z
    .string({ required_error: "Business name is required" })
    .min(1, "Business Name is required"),

  address: z
    .string({ required_error: "Address is required" })
    .min(1, "Address is required"),
  phoneNumber: z.string().optional(),
  profileImage: z
    .any()
    .refine(
      (file) => {
        // Ensure file is valid
        return file && typeof file === "object" && file.size !== undefined;
      },
      {
        message: "Please upload a valid file",
      }
    )
    .refine((file) => file && file.size <= 2 * 1024 * 1024, {
      message: "File size must not exceed 2MB",
    })
    .optional(),
});

function ProfileSettings() {
  const [preview, setPreview] = React.useState<string | null>(null);
  const [showPhoneInput, setShowPhoneInput] = React.useState(false);
  const [uploadedFile, setUploadedFile] = React.useState<File | null>(null);
  const user = useSelector((state: RootState) => state.user);

  const form = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: user.first_name || "",
      lastName: user.last_name || "",
      phoneNumber: user.phone_number || "",
      profileImage: user.profile_image || null,
      address: user.business.address || "",
      name: user.business.name || "",
    },
  });

  React.useEffect(() => {
    form.reset({
      firstName: user.first_name || "",
      lastName: user.last_name || "",
      phoneNumber: user.phone_number || "",
      profileImage: user.profile_image || null,
      address: user.business.address || "",
      name: user.business.name || "",
    });
  }, [user, form]);

  const onSubmit = (values: any) => {
    console.log("Saved Data:", values);
    alert("Changes saved successfully!");
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPreview(imageUrl);
      setUploadedFile(file);
    }
  };

  return (
    <div className='w-[90%] mx-auto h-full '>
      <h2 className='text-[18px] font-semibold text-gray-600 dark:text-gray-400 '>
        Settings /{" "}
        <span className='font-semibold text-gray-900 dark:text-gray-200'>
          Profile Settings
        </span>
      </h2>
      <Separator className='my-5' />

      <h2 className='text-xl font-semibold text-[#1f1f1f] dark:text-gray-200 mb-4'>
        Profile Settings
      </h2>

      {/* Profile Picture Upload */}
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

        <Button asChild variant='outline' className='flex items-center gap-2'>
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

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4 mt-6'>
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

          {/* Save Changes Button */}
          <Button type='submit' className='w-full'>
            Save Changes
          </Button>
        </form>
      </Form>
    </div>
  );
}
