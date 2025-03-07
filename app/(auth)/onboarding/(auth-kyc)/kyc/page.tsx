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
import { File, Loader2, TriangleAlert, Upload, X } from "lucide-react";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { kycSchema } from "@/lib/zodSchema";
import { useEffect, useState } from "react";
import ErrorMessage from "@/components/local/errorMessage";
import Live from "./Live";
import { base64ToFile, fileToBase64 } from "@/lib/utils";
import { useGetCountriesQuery, useSubmitKycMutation } from "@/redux/appData";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

export default function Kyc() {
  const [globalError, setGlobalError] = useState<string>("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadedFileFront, setUploadedFileFront] = useState<File | null>(null);
  const [uploadedFileBack, setUploadedFileBack] = useState<File | null>(null);
  const [isLive, setIsLive] = useState(false);
  const [faceCapture, setFaceCapture] = useState<File | null>(null);
  const [open, setOpen] = useState(false);

  const [submitKyc, { isLoading, isSuccess, isError, error }] =
    useSubmitKycMutation();
  const {
    data,
    isLoading: isLoadingCountries,
    isError: isErrorCountries,
  } = useGetCountriesQuery(undefined);
  // console.log(data && data);
  const router = useRouter();

  const user = useSelector((state: RootState) => state.user);

  const form = useForm<z.infer<typeof kycSchema>>({
    resolver: zodResolver(kycSchema),
    defaultValues: {
      country: "",
      document_type: undefined,
      front_document: undefined,
      back_document: undefined,
      document: undefined,
    },
  });

  // const handleFileUploadFront = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   if (e.target.files && e.target.files[0]) {
  //     const file = e.target.files[0];
  //     setUploadedFileFront(file);
  //   }
  // };

  // const handleFileUploadBack = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   if (e.target.files && e.target.files[0]) {
  //     const file = e.target.files[0];
  //     setUploadedFileBack(file);
  //   }
  // };

  // const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   if (e.target.files && e.target.files[0]) {
  //     const file = e.target.files[0];
  //     setUploadedFile(file);
  //   }
  // };

  // const onSubmit = async (values: z.infer<typeof kycSchema>) => {
  //   setGlobalError(""); // Clear any previous global errors
  //   try {
  //     // Prepare the credentials object based on the document type
  //     // const credentials = {
  //     //   ...values,
  //     //   ...(values.document_type === "PASSPORT"
  //     //     ? { front_document: uploadedFile } // Send front_document only if it's a passport
  //     //     : {
  //     //         front_document: uploadedFileFront, // Send front_document for other document types
  //     //         back_document: uploadedFileBack, // Send back_document for other document types
  //     //       }),
  //     // };

  //     // const { document, ...payloadWithoutDocument } = credentials;
  //     // console.log("payloadWithoutDocument", payloadWithoutDocument);
  //     // If the user hasn't completed the face capture, save data and trigger the live capture
  //     if (!faceCapture) {
  //       // console.log(
  //       //   "Saving data without face capture:",
  //       //   payloadWithoutDocument
  //       // );
  //       const fileBase64 = uploadedFile && (await fileToBase64(uploadedFile)); // Convert front file
  //       const frontFileBase64 =
  //         uploadedFileFront && (await fileToBase64(uploadedFileFront)); // Convert front file
  //       const backFileBase64 =
  //         uploadedFileBack && (await fileToBase64(uploadedFileBack)); // Convert back file
  //       const kyc = {
  //         ...values,
  //         front_document: frontFileBase64,
  //         back_document: backFileBase64,
  //         document: fileBase64,
  //       };
  //       localStorage.setItem("kyc", JSON.stringify(kyc)); // Save the form data to local storage
  //       setIsLive(true); // Trigger the live capture component to appear
  //     } else {
  //       // If face capture is done, proceed with submitting the data
  //       const data = localStorage.getItem("kyc");
  //       const faceCaptureData = localStorage.getItem("faceCapture");
  //       if (data && faceCaptureData) {
  //         const savedData = JSON.parse(data);
  //         const savedFaceCaptureData = JSON.parse(faceCaptureData);

  //         console.log("Submitting data with face capture:", {
  //           ...savedData,
  //           savedFaceCaptureData,
  //         });
  //         const frontFile = base64ToFile(
  //           savedData.front_document,
  //           "front_document.png"
  //         );
  //         const backFile = base64ToFile(
  //           savedData.back_document,
  //           "back_document.png"
  //         );
  //         const documentFile = base64ToFile(savedData.document, "document.png");
  //         const faceCaptureFile = base64ToFile(savedFaceCaptureData, "face.png");
  //         const credentials = {
  //           ...savedData,
  //           face_capture: faceCaptureFile,
  //           ...(savedData.document_type === "PASSPORT"
  //             ? { front_document: documentFile } // Send front_document only if it's a passport
  //             : {
  //                 front_document: frontFile, // Send front_document for other document types
  //                 back_document: backFile, // Send back_document for other document types
  //               }),
  //         };

  //         console.log("Submitting credentials:", credentials);
  //         //  await login(credentials);
  //       }
  //     }
  //   } catch (error) {
  //     // Handle unexpected errors
  //     setGlobalError("An unexpected error occurred.");
  //     console.error("An error occurred:", error);
  //   }
  // };

  const onSubmit = async (values: z.infer<typeof kycSchema>) => {
    setGlobalError(""); // Clear previous global errors

    try {
      // Convert files to Base64
      const documentBase64 = uploadedFile
        ? await fileToBase64(uploadedFile)
        : null;
      const frontBase64 = uploadedFileFront
        ? await fileToBase64(uploadedFileFront)
        : null;
      const backBase64 = uploadedFileBack
        ? await fileToBase64(uploadedFileBack)
        : null;

      if (!faceCapture) {
        // Save data for later
        const kyc = {
          ...values,
          document: documentBase64,
          front_document: frontBase64,
          back_document: backBase64,
        };
        localStorage.setItem("kyc", JSON.stringify(kyc));
        console.log("KYC saved to localStorage:", kyc);

        setIsLive(true); // Trigger live capture
      } else {
        // Retrieve saved data and submit
        const kycData = localStorage.getItem("kyc");
        const faceCaptureData = localStorage.getItem("faceCapture");

        if (kycData && faceCaptureData) {
          const savedData = JSON.parse(kycData);
          const savedFaceCapture = JSON.parse(faceCaptureData);

          // Reconstruct files
          const documentFile = savedData.document
            ? base64ToFile(savedData.document, "document.png")
            : null;
          const frontFile = savedData.front_document
            ? base64ToFile(savedData.front_document, "front_document.png")
            : null;
          const backFile = savedData.back_document
            ? base64ToFile(savedData.back_document, "back_document.png")
            : null;
          const faceFile = base64ToFile(savedFaceCapture, "face.png");

          // Prepare credentials
          const credentials = {
            ...savedData,
            face_capture: faceCapture || faceFile,
            user: user.id,
            ...(savedData.document_type === "PASSPORT"
              ? { front_document: uploadedFile || documentFile }
              : {
                  front_document: uploadedFileFront || frontFile,
                  back_document: uploadedFileBack || backFile,
                }),
          };

          const { document, ...processed } = credentials;
          console.log("Submitting credentials:", processed);
          await submitKyc(processed); // Replace with your API call
          // console.log("reslgkjkfjose", res);
        } else {
          setGlobalError("Incomplete data in local storage.");
        }
      }
    } catch (error) {
      setGlobalError("An unexpected error occurred.");
      console.error("Error during submission:", error);
    }
  };
  const document_type = form.watch("document_type");

  useEffect(() => {
    if (document_type === "PASSPORT") {
      form.setValue("back_document", null); // Clear back_document for PASSPORT
      form.setValue("front_document", null); // Clear back_document for PASSPORT
    }
    if (document_type !== "PASSPORT") {
      form.setValue("document", null);
    }
  }, [document_type, form]);

  // useEffect(() => {
  //   if (document_type) {
  //     form.trigger(["front_document", "back_document", "document"]);
  //   }
  // }, [document_type, form]);

  useEffect(() => {
    if (isSuccess) {
      toast.success(`KYC verification submitted Successfully`);
      // console.log(dataLogin);
      router.push("/");
    } else if (isError) {
      if ("data" in error && typeof error.data === "object") {
        const errorMessage = (error.data as { message?: string })?.message;
        setGlobalError(errorMessage || "submission failed.");
        toast.error(errorMessage || "submission failed.");
      } else {
        setGlobalError("An unexpected error occurred.");
        toast.error("An unexpected error occurred.");
      }
    }
  }, [isSuccess, isError, error, router]);

  if (isLive) {
    return (
      <Live
        faceCapture={faceCapture}
        setFaceCapture={setFaceCapture}
        open={open}
        setOpen={setOpen}
        setIsLive={setIsLive}
      />
    );
  }

  return (
    <div className='w-full'>
      <h1 className='text-xl lg:text-[40px] font-medium mb-4 font-satoshi'>
        KYC Verification
      </h1>
      <p className='text-sm text-gray-500 mb-6'>
        Please complete the KYC process (national ID, driver license, passport,
        residence permit)
      </p>

      <div>
        {globalError && <ErrorMessage error={globalError} />}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
            <div className='flex md:flex-row flex-col items-center w-full gap-3'>
              <FormField
                control={form.control}
                name='country'
                render={({ field }) => (
                  <FormItem className='w-full'>
                    <FormLabel className='font-semibold text-base'>
                      Country
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      defaultValue=''
                    >
                      <SelectTrigger>
                        <SelectValue placeholder='Select your country' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {isLoadingCountries ? (
                            <div className='flex items-center gap-1 text-xs'>
                              Loading countries
                              <Loader2 className='animate-spin' />
                            </div>
                          ) : isErrorCountries ? (
                            <div className='flex items-center gap-1 text-xs text-red-500'>
                              Error loading countries
                              <TriangleAlert />
                            </div>
                          ) : data && data?.data.length > 0 ? (
                            data?.data?.map(
                              (
                                country: { name: string; alpha_2: string },
                                index: number
                              ) => (
                                <SelectItem key={index} value={country.alpha_2}>
                                  {country.name}
                                </SelectItem>
                              )
                            )
                          ) : (
                            <div className='flex items-center gap-1 text-xs'>
                              No countries available
                            </div>
                          )}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='document_type'
                render={({ field }) => (
                  <FormItem className='w-full'>
                    <FormLabel className='font-semibold text-base'>
                      Document type
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      value={field.value}
                      defaultValue=''
                    >
                      <SelectTrigger>
                        <SelectValue placeholder='Select a Document Type' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value='NATIONAL_ID'>
                            National ID
                          </SelectItem>
                          <SelectItem value='DRIVER_LICENSE'>
                            Driver License
                          </SelectItem>
                          <SelectItem value='PASSPORT'>Passport</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {document_type !== undefined && (
              <>
                <FormLabel className='font-semibold text-base mt-3'>
                  Upload Document
                </FormLabel>
                {document_type === "NATIONAL_ID" ||
                document_type === "DRIVER_LICENSE" ? (
                  <div className='flex flex-col lg:flex-row gap-4 w-full'>
                    {/* Front Document Field */}
                    <FormField
                      control={form.control}
                      name='front_document'
                      render={({ field }) => (
                        <FormItem className='w-full'>
                          <div className='flex'>
                            <div className='flex-1'>
                              {uploadedFileFront ? (
                                <div className='border rounded-[16px] p-4 flex items-center justify-between'>
                                  <div className='flex items-center gap-2'>
                                    <span className='border flex items-center justify-center p-2 bg-secondary rounded-[12px]'>
                                      <File
                                        size={18}
                                        className='text-gray-600 w-6 h-6'
                                      />
                                    </span>
                                    <span className='text-gray-700 flex flex-col'>
                                      <p>{uploadedFileFront.name}</p>
                                      <p>{uploadedFileFront.type}</p>
                                    </span>
                                  </div>
                                  <span
                                    className='border rounded-full h-10 w-10 flex items-center justify-center hover:bg-gray-200 cursor-pointer'
                                    onClick={() => {
                                      setUploadedFileFront(null);
                                      field.onChange(null); // Clear the file in the form state
                                    }}
                                  >
                                    <X className='text-[#474747] w-6 h-6' />
                                  </span>
                                </div>
                              ) : (
                                <label
                                  htmlFor='fileUploadFront'
                                  className='border-dashed border-2 rounded-[16px] p-4 text-center cursor-pointer flex flex-col items-center gap-2 justify-center'
                                >
                                  <p>Front side</p>
                                  <div className='border flex items-center justify-center p-2 bg-secondary rounded-[12px]'>
                                    <Upload size={24} />
                                  </div>
                                  <div className='flex flex-col gap-2'>
                                    <span>Drag file here or choose file</span>
                                    <span className='grid grid-cols-3 items-center gap-3'>
                                      <span className='border rounded-[20px] p-1'>
                                        .pdf
                                      </span>
                                      <span className='border rounded-[20px] p-1'>
                                        .png
                                      </span>
                                      <span className='border rounded-[20px] p-1'>
                                        .jpg
                                      </span>
                                    </span>
                                  </div>
                                </label>
                              )}
                              <input
                                id='fileUploadFront'
                                type='file'
                                accept='.jpg,.jpeg,.png,.pdf'
                                className='hidden'
                                onChange={(e) => {
                                  const file = e.target.files?.[0] || null;
                                  setUploadedFileFront(file);
                                  field.onChange(file); // Update the form state with the single file
                                }}
                              />
                            </div>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Back Document Field */}
                    <FormField
                      control={form.control}
                      name='back_document'
                      render={({ field }) => (
                        <FormItem className='w-full'>
                          <div className='flex'>
                            <div className='flex-1'>
                              {uploadedFileBack ? (
                                <div className='border rounded-[16px] p-4 flex items-center justify-between'>
                                  <div className='flex items-center gap-2'>
                                    <span className='border flex items-center justify-center p-2 bg-secondary rounded-[12px]'>
                                      <File
                                        size={18}
                                        className='text-gray-600 w-6 h-6'
                                      />
                                    </span>
                                    <span className='text-gray-700 flex flex-col'>
                                      <p>{uploadedFileBack.name}</p>
                                      <p>{uploadedFileBack.type}</p>
                                    </span>
                                  </div>
                                  <span
                                    className='border rounded-full h-10 w-10 flex items-center justify-center hover:bg-gray-200 cursor-pointer'
                                    onClick={() => {
                                      setUploadedFileBack(null);
                                      field.onChange(null); // Clear the file in the form state
                                    }}
                                  >
                                    <X className='text-[#474747] w-6 h-6' />
                                  </span>
                                </div>
                              ) : (
                                <label
                                  htmlFor='fileUploadBack'
                                  className='border-dashed border-2 rounded-[16px] p-4 text-center cursor-pointer flex flex-col items-center gap-2 justify-center'
                                >
                                  <p>Back side</p>
                                  <div className='border flex items-center justify-center p-2 bg-secondary rounded-[12px]'>
                                    <Upload size={24} />
                                  </div>
                                  <div className='flex flex-col gap-2'>
                                    <span>Drag file here or choose file</span>
                                    <span className='grid grid-cols-3 items-center gap-3'>
                                      <span className='border rounded-[20px] p-1'>
                                        .pdf
                                      </span>
                                      <span className='border rounded-[20px] p-1'>
                                        .png
                                      </span>
                                      <span className='border rounded-[20px] p-1'>
                                        .jpg
                                      </span>
                                    </span>
                                  </div>
                                </label>
                              )}
                              <input
                                id='fileUploadBack'
                                type='file'
                                accept='.jpg,.jpeg,.png,.pdf'
                                className='hidden'
                                onChange={(e) => {
                                  const file = e.target.files?.[0] || null;
                                  setUploadedFileBack(file);
                                  field.onChange(file); // Update the form state with the single file
                                }}
                              />
                            </div>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                ) : (
                  <FormField
                    control={form.control}
                    name='document'
                    render={({ field }) => (
                      <FormItem>
                        <div className='flex'>
                          <div className='flex-1'>
                            {uploadedFile ? (
                              <div className='border rounded-[16px] p-4 flex items-center justify-between'>
                                <div className='flex items-center gap-2'>
                                  <span className='border flex items-center justify-center p-2 bg-secondary rounded-[12px]'>
                                    <File
                                      size={18}
                                      className='text-gray-600 w-6 h-6'
                                    />
                                  </span>
                                  <span className='text-gray-700 flex flex-col'>
                                    <p>{uploadedFile.name}</p>
                                    <p>{uploadedFile.type}</p>
                                  </span>
                                </div>
                                <span
                                  className='border rounded-full h-10 w-10 flex items-center justify-center hover:bg-gray-200 cursor-pointer'
                                  onClick={() => {
                                    setUploadedFile(null);
                                    field.onChange(null); // Clear the file in the form state
                                  }}
                                >
                                  <X className='text-[#474747] w-6 h-6' />
                                </span>
                              </div>
                            ) : (
                              <label
                                htmlFor='fileUpload'
                                className='border-dashed border-2 rounded-[16px] p-4 text-center cursor-pointer flex items-center gap-2 justify-center'
                              >
                                <div className='border flex items-center justify-center p-2 bg-secondary rounded-[12px]'>
                                  <Upload size={24} />
                                </div>
                                <div className='flex flex-col gap-2'>
                                  <span>Drag file here or choose file</span>
                                  <span className='grid grid-cols-3 items-center gap-3'>
                                    <span className='border rounded-[20px] p-1'>
                                      .pdf
                                    </span>
                                    <span className='border rounded-[20px] p-1'>
                                      .png
                                    </span>
                                    <span className='border rounded-[20px] p-1'>
                                      .jpg
                                    </span>
                                  </span>
                                </div>
                              </label>
                            )}
                            <input
                              id='fileUpload'
                              type='file'
                              accept='.jpg,.jpeg,.png,.pdf'
                              className='hidden'
                              onChange={(e) => {
                                const file = e.target.files?.[0] || null;
                                setUploadedFile(file);
                                field.onChange(file); // Update the form state with the single file
                              }}
                            />
                          </div>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
              </>
            )}

            <div className='w-full mt-5'>
              {isLoading ? (
                <Button
                  disabled
                  className='flex items-center justify-center gap-1 w-full'
                >
                  <span>Please wait</span>
                  <Loader2 className='animate-spin' />
                </Button>
              ) : (
                <>
                  <Button
                    className={`w-full ${
                      (document_type === "PASSPORT" && !uploadedFile) ||
                      (document_type !== "PASSPORT" &&
                        (!uploadedFileFront || !uploadedFileBack))
                        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                        : ""
                    }`}
                    disabled={
                      (document_type === "PASSPORT" && !uploadedFile) ||
                      (document_type !== "PASSPORT" &&
                        (!uploadedFileFront || !uploadedFileBack))
                    }
                  >
                    {!faceCapture ? "Face Capture" : "Submit for verification"}
                  </Button>
                </>
              )}
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
