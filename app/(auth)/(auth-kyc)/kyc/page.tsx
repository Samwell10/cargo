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
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { File, Loader2, Upload, X } from "lucide-react";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { kycSchema } from "@/lib/zodSchema";
import { useState } from "react";
import ErrorMessage from "@/components/local/errorMessage";

export default function Kyc() {
  const [globalError, setGlobalError] = useState<string>("");
  const [uploadedFiles, setUploadedFiles] = useState<(File | null)[]>([
    null,
    null,
  ]);

  const isLoadingRegister = false;

  const form = useForm<z.infer<typeof kycSchema>>({
    resolver: zodResolver(kycSchema),
    defaultValues: {
      country: "",
      documentType: "",
      document: undefined,
    },
  });

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.target.files && e.target.files[0]) {
      const files = [...uploadedFiles];
      files[index] = e.target.files[0];
      setUploadedFiles(files);
    }
  };

  const onSubmit = async (values: z.infer<typeof kycSchema>) => {
    setGlobalError("");
    try {
      console.log({ ...values, documents: uploadedFiles });

      // await login(credentials);
    } catch (error) {
      setGlobalError("An unexpected error occurred.");
      console.error("An error occurred:", error);
    }
  };

  return (
    <div className="w-full">
      <h1 className="text-xl lg:text-[40px] font-medium mb-4 font-satoshi">
        KYC Verification
      </h1>
      <p className="text-sm text-gray-500 mb-6">
        Please complete the KYC process (national ID, driver license, passport,
        residence permit)
      </p>

      <div>
        {globalError && <ErrorMessage error={globalError} />}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="flex md:flex-row flex-col items-center w-full gap-3">
              <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="font-semibold text-base">
                      Country
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      defaultValue=""
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select your country" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="Nigeria">Nigeria</SelectItem>
                          <SelectItem value="Ghana">Ghana</SelectItem>
                          <SelectItem value="USA">USA</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="documentType"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel className="font-semibold text-base">
                      Document type
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      defaultValue=""
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a Document Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="ID">National ID</SelectItem>
                          <SelectItem value="Driver License">
                            Driver License
                          </SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex flex-col gap-4">
              <FormField
                control={form.control}
                name="document"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-semibold text-base">
                      Upload Document
                    </FormLabel>
                    <div className="flex gap-4">
                      {uploadedFiles.map((file, index) => (
                        <div key={index} className="flex-1">
                          {file ? (
                            <div className="border rounded-[16px] p-4 flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="border flex items-center justify-center p-2 bg-secondary rounded-[12px]">
                                  <File
                                    size={18}
                                    className="text-gray-600 w-6 h-6"
                                  />
                                </span>
                                <span className="text-gray-700 flex flex-col">
                                  <p>{file.name}</p>
                                  <p>{file.type}</p>
                                </span>
                              </div>
                              <span
                                className="border rounded-full h-10 w-10 flex items-center justify-center hover:bg-gray-200 cursor-pointer"
                                onClick={() => {
                                  const updatedFiles = [...uploadedFiles];
                                  updatedFiles[index] = null;
                                  setUploadedFiles(updatedFiles);
                                }}
                              >
                                <X className="text-[#474747] w-6 h-6" />
                              </span>
                            </div>
                          ) : (
                            <label
                              htmlFor={`fileUpload-${index}`}
                              className="border-dashed border-2 rounded-[16px] p-6 text-center cursor-pointer flex flex-col items-center gap-4"
                            >
                              <span>
                                {index === 0 ? "Front Side" : "Back Side"}
                              </span>
                              <div className="border flex items-center justify-center p-2 bg-secondary rounded-[12px]">
                                <Upload size={24} />
                              </div>
                              <span>Drag file here or choose file</span>
                              <span className="grid grid-cols-3 items-center gap-3">
                                <span className="border rounded-[20px] p-2">
                                  .pdf
                                </span>
                                <span className="border rounded-[20px] p-2">
                                  .png
                                </span>
                                <span className="border rounded-[20px] p-2">
                                  .jpg
                                </span>
                              </span>
                            </label>
                          )}
                          <input
                            id={`fileUpload-${index}`}
                            type="file"
                            accept=".jpg,.jpeg,.png,.pdf"
                            className="hidden"
                            onChange={(e) => {
                              handleFileUpload(e, index);
                              const files = [...uploadedFiles];
                              files[index] = e.target.files?.[0] || null;
                              setUploadedFiles(files);
                              field.onChange(files); // Update the form state with the entire array
                            }}
                          />
                        </div>
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="w-full mt-5">
              {isLoadingRegister ? (
                <Button
                  disabled
                  className="flex items-center justify-center gap-1 w-full"
                >
                  <span>Please wait</span>
                  <Loader2 className="animate-spin" />
                </Button>
              ) : (
                <Button
                  className={`w-full ${
                    uploadedFiles.some((file) => !file)
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : ""
                  }`}
                  disabled={uploadedFiles.some((file) => !file)}
                  type="submit"
                >
                  Submit for verification
                </Button>
              )}
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
