// "use client";

// import BankAccount from "@/components/local/auth-payment/BankAccount";
// import Card from "@/components/local/auth-payment/Card";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// export default function ConnectPayment() {
//   return (
//     <div className="w-full">
//       <h1 className="text-xl lg:text-[40px] font-medium mb-4 font-satoshi">
//         Connect Payment{" "}
//       </h1>
//       <p className="text-sm text-gray-500 mb-6">
//         Choose a payment method to connect{" "}
//       </p>

//       <div className="">
//         <Tabs defaultValue="bank" className="">
//           <TabsList className="">
//             <TabsTrigger value="bank">Bank Account</TabsTrigger>
//             <TabsTrigger value="card">Credit/Debit Card</TabsTrigger>
//           </TabsList>
//           <TabsContent value="bank">
//             <BankAccount />
//           </TabsContent>
//           <TabsContent value="card">
//             <Card />
//           </TabsContent>

//         </Tabs>
//       </div>
//     </div>
//   );
// }

"use client";
import { File, ListChecks, Loader2 } from "lucide-react";
import React, { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ChildFormRef } from "@/lib/types";

import { useRouter } from "next/navigation";
import { useCreateBankMutation, useCreateCardMutation } from "@/redux/appData";
import BankAccount from "@/components/local/auth-payment/BankAccount";
import Card from "@/components/local/auth-payment/Card";

interface FormData {
  bank: {
    bank_name: string;
    account_number: string;
    swift_code: string;
  };
  card: {
    card_holder_name: string;
    card_number: string;
    expiry_date: string;
    card_type: "VISA" | "MASTERCARD" | "AMEX" | "OTHER";
    // is_default: boolean;
  };
}

const ConnectPayment = () => {
  const [step, setStep] = useState(0);
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    bank: {
      bank_name: "",
      account_number: "",
      swift_code: "",
    },
    card: {
      card_holder_name: "",
      card_number: "",
      expiry_date: "",
      card_type: "VISA",
    },
  });

  const [
    createBank,
    { isLoading: isCreatingBank, isError: isErrorBank, error: errorBank },
  ] = useCreateBankMutation();

  const [
    createCard,
    { isLoading: isCreatingCard, isError: isErrorCard, error: errorCard },
  ] = useCreateCardMutation();

  const bankRef = useRef<ChildFormRef>(null);
  const cardRef = useRef<ChildFormRef>(null);

  const forms = [
    {
      keyInFormData: "bank",
      title: "Bank",
      icon: <File />,
      component: (
        <BankAccount defaultValues={formData.bank} ref={bankRef} />
      ),
      ref: bankRef,
    },
    {
      keyInFormData: "card",
      title: "Card",
      icon: <ListChecks />,
      component: <Card defaultValues={formData.card} ref={cardRef} />,
      ref: cardRef,
    },
  ];

  const handleNext = async () => {
    const currentStepObj = forms[step];
    const currentRef = currentStepObj.ref.current;
    if (!currentRef) return;

    const { isValid, values } = await currentRef.validateAndGetData();
    if (isValid) {
      // Prepare data for this step only
      const stepData: Record<string, any> = {
        [currentStepObj.keyInFormData]: values,
      };
      console.log(values);

      // try {
      //   const credentials = {
      //     uid,
      //     ...values,
      //     ...(step === forms.length - 1 ? { status: "PENDING" } : {}), // Set status "ACTIVE" on last step
      //   };
      //   console.log(credentials, uid);

      //   if (step === forms.length - 1) {
      //     // Extract milestones from values
      //     const milestones =
      //       values.milestones?.map((milestone: any) => ({
      //         contract: uid,
      //         description: milestone.description,
      //       })) || [];

      //     // Create milestones first

      //     try {
      //       const res = await updateContract({ credentials, uid }).unwrap();
      //       console.log("Contract successfully updated:", res);
      //       toast.success("Contract successfully submitted!");
      //       router.push("/contract");
      //     } catch (error) {
      //       console.error("Update failed", error);
      //       toast.error("Failed to update contract. Please try again.");
      //       return;
      //     }
      //   } else {
      //     const res = await updateContract({
      //       credentials,
      //       uid,
      //     }).unwrap();
      //     console.log("Contract successfully updated:", res);
      //   }

      //   // Update local state (for UI purposes)
      //   setFormData((prev) => ({
      //     ...prev,
      //     ...stepData,
      //   }));

      //   // Move to the next step or finalize
      //   if (step < forms.length - 1) {
      //     setStep((prev) => prev + 1);
      //   } else {
      //     localStorage.removeItem("contractFormData"); // Clear storage on final submission
      //   }
      // } catch (error) {
      //   console.error("Update failed", error);
      //   toast.error("Failed to update contract. Please try again.");
      // }
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  return (
    <div className='flex flex-col min-h-[95vh] dark:bg-gray-900 text-gray-800 dark:text-gray-100'>
      {/* Breadcrumb */}
      <div className='text-gray-500 dark:text-gray-400 text-sm mb-4'>
        Contracts /{" "}
        <span className='text-gray-800 dark:text-gray-100 font-medium'>
          Contract Creation
        </span>
      </div>

      {/* Title */}
      <h2 className='text-xl lg:text-2xl font-medium font-satoshi mb-6'>
        Contract Creation
      </h2>

      {/* Step Navigation */}
      <div className='grid grid-cols-4 items-center space-x-5 mb-6 justify-center w-[90%] mx-auto'>
        {forms.map((form, index) => (
          <div key={index} className='flex items-center space-x-2'>
            <div
              className={`w-10 h-10 flex items-center justify-center rounded-full text-xl ${
                index === step
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
              }`}
            >
              {form.icon}
            </div>
            <p className='dark:text-gray-300'> {form.title}</p>
            {index < forms.length - 1 && (
              <div className='w-10 h-px bg-gray-300 dark:bg-gray-700'></div>
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className='p-6 flex-grow bg-white dark:bg-gray-800'>
        {forms[step].component}
      </div>

      {/* Navigation Buttons */}
      <Separator className='my-6 dark:bg-gray-700' />
      <div className='mt-auto flex justify-end gap-5 py-4'>
        <Button
          variant={"secondary"}
          className={`${step === 0 ? "opacity-50" : ""}`}
          onClick={handleBack}
          disabled={step === 0}
        >
          Back
        </Button>
        <Button
          onClick={handleNext}
          className='bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600'
        >
          {step === forms.length - 1 ? "Submit" : "Next"}
          {/* {isUpdating && <Loader2 className='animate-spin' />} */}
        </Button>
      </div>
    </div>
  );
};

export default ConnectPayment;
