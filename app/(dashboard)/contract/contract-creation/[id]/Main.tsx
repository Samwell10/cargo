// @ts-nocheck

"use client";
import { ChartBar, File, ListChecks, Loader2, User2 } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import TemplateSection from "../(components)/TemplateSection";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ChildFormRef } from "@/lib/types";
import CustomTerms from "../(components)/CustomTerms";
import Parties from "../(components)/Parties";
import Milestones from "../(components)/Milestones";
import {
  useCreateMilestoneMutation,
  useGetContractDetailsQuery,
  useGetMilestonesQuery,
  useUpdateContractMutation,
} from "@/redux/appData";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface FormData {
  templateSection: {
    contract_template: number;
  };
  customTerms: {
    terms: string[];
    custom_terms: string[];
  };

  parties: {
    partyA: string;
  };

  milestones: { description: string }[];
}

const Main = ({ uid }: { uid: string }) => {
  console.log("contract id", uid);
  const [step, setStep] = useState(0);
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    templateSection: { contract_template: undefined },
    customTerms: { terms: [""], custom_terms: [""] },
    parties: { partyA: "" },
    milestones: [{ description: "" }, { description: "" }],
  });
  const { data: milestonesData, isLoading: isLoadingMilestones } =
    useGetMilestonesQuery({
      contract_uid: uid,
    });
  console.log("h", milestonesData && milestonesData);

  const { data: contractData, isLoading: isLoadingContractData } =
    useGetContractDetailsQuery(uid);
  console.log(contractData && contractData);
  // {
  //     "id": 2,
  //     "uid": "43KDVQ",
  //     "client": 3,
  //     "freight_agent": 2,
  //     "contract_template": 3,
  //     "terms": [
  //         {
  //             "id": 2,
  //             "name": "DELIVERY_60",
  //             "description": "Delivery must be completed within 60 days of shipment."
  //         },
  //         {
  //             "id": 3,
  //             "name": "UPFRONT_50",
  //             "description": "Client must pay 50% upfront before shipment begins."
  //         }
  //     ],
  //     "custom_terms": [],
  //     "status": "ACTIVE",
  //     "created_at": "2025-02-12T16:19:34.652126Z",
  //     "client_data": {
  //         "id": 3,
  //         "name": "simone-hatfield-5502",
  //         "business_name": null
  //     },
  //     "freight_agent_data": {
  //         "id": 2,
  //         "name": "samuel-akinyemi-0365"
  //     }
  // }
  const [
    createMilestone,
    {
      isLoading: isCreatingMilestone,
      isError: isErrorMilestone,
      error: errorMilestone,
    },
  ] = useCreateMilestoneMutation();

  const [
    updateContract,
    { isLoading: isUpdating, isError: isErrorUpdating, error: errorUpdating },
  ] = useUpdateContractMutation();

  // console.log("F",contractData?.data?.contract_template);

  useEffect(() => {
    if (contractData || milestonesData) {
      setFormData((prev) => ({
        templateSection: {
          contract_template:
            contractData?.data?.contract_template ??
            prev.templateSection.contract_template,
        },
        customTerms: {
          terms:
            contractData?.data?.terms?.map((term) => term.id) ??
            prev.customTerms.terms,
          custom_terms:
            contractData?.data?.custom_terms ?? prev.customTerms.custom_terms,
        },
        parties: {
          partyA: contractData?.data?.client_data?.name ?? prev.parties.partyA,
        },
        milestones:
          milestonesData?.data?.map((milestone) => ({
            description: milestone.description,
          })) ?? prev.milestones,
      }));
    }
  }, [contractData, milestonesData]);

  const templateSectionRef = useRef<ChildFormRef>(null);
  const customTermsRef = useRef<ChildFormRef>(null);
  const partiesRef = useRef<ChildFormRef>(null);
  const milestonesRef = useRef<ChildFormRef>(null);

  const forms = [
    {
      keyInFormData: "templateSection",
      title: "Template Selection",
      icon: <File />,
      component: (
        <TemplateSection
          defaultValues={formData.templateSection}
          ref={templateSectionRef}
        />
      ),
      ref: templateSectionRef,
    },
    {
      keyInFormData: "customTerms",
      title: "Custom Terms",
      icon: <ListChecks />,
      component: (
        <CustomTerms
          defaultValues={formData.customTerms}
          ref={customTermsRef}
        />
      ),
      ref: customTermsRef,
    },
    {
      keyInFormData: "parties",
      title: "Party Details",
      icon: <User2 />,
      component: <Parties defaultValues={formData.parties} ref={partiesRef} />,
      ref: partiesRef,
    },
    {
      keyInFormData: "milestones",
      title: "Milestones",
      icon: <ChartBar />,
      component: (
        <Milestones
          defaultValues={{
            milestones: formData.milestones,
          }}
          ref={milestonesRef}
        />
      ),
      ref: milestonesRef,
    },
  ];

  // Load data from local storage on mount
  useEffect(() => {
    const savedData = localStorage.getItem("contractFormData");
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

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

      try {
        const credentials = {
          uid,
          ...values,
          ...(step === forms.length - 1 ? { status: "PENDING" } : {}), // Set status "ACTIVE" on last step
        };
        console.log(credentials, uid);

        if (step === forms.length - 1) {
          // Extract milestones from values
          const milestones =
            values.milestones?.map((milestone: any) => ({
              contract: uid,
              description: milestone.description,
            })) || [];

          // Create milestones first
          console.log(milestones);
          try {
            await Promise.all(
              milestones.map((milestone) =>
                createMilestone({
                  credentials: {
                    contract: uid,
                    description: milestone.description,
                  },
                  contract_uid: uid,
                }).unwrap()
              )
            );
            console.log("All milestones created successfully.");
          } catch (error) {
            console.error("Error creating milestones:", error);
            toast.error("Failed to create milestones. Please try again.");
            return; // Stop execution if milestones fail
          }

          // Once milestones are created, update the contract with ACTIVE status
          try {
            const res = await updateContract({ credentials, uid }).unwrap();
            console.log("Contract successfully updated:", res);
            toast.success("Contract successfully submitted!");
            router.push("/contract");
          } catch (error) {
            console.error("Update failed", error);
            toast.error("Failed to update contract. Please try again.");
            return;
          }
        } else {
          const res = await updateContract({
            credentials,
            uid,
          }).unwrap();
          console.log("Contract successfully updated:", res);
        }

        // Update local state (for UI purposes)
        setFormData((prev) => ({
          ...prev,
          ...stepData,
        }));

        // Move to the next step or finalize
        if (step < forms.length - 1) {
          setStep((prev) => prev + 1);
        } else {
          localStorage.removeItem("contractFormData"); // Clear storage on final submission
        }
      } catch (error) {
        console.error("Update failed", error);
        toast.error("Failed to update contract. Please try again.");
      }
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  return (
    <div className='flex flex-col  dark:bg-gray-900 text-gray-800 dark:text-gray-100'>
      <div className="min-h-[68vh] overflow-y-auto scrollbar-thin scrollbar-thumb-[#161616] scrollbar-track-[#F6F6F6]">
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
        <div className='flex items-center gap-16 space-x-5 mb-6 justify-center w-[100%] mx-auto'>
          {forms.map((form, index) => (
            <div key={index} className='flex items-center space-x-2'>
              <div
                className={`w-[48px] h-[48px] flex items-center justify-center rounded-[12px] text-lg ${
                  index === step
                    ? "bg-white text-black border border-[#000000] dark:bg-gray-700 dark:text-gray-300"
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
        <div className='p-6 px-28 flex-grow bg-white dark:bg-gray-800'>
          {forms[step].component}
        </div>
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
          {isUpdating && <Loader2 className='animate-spin' />}
        </Button>
      </div>
    </div>
  );
};

export default Main;
