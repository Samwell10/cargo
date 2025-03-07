import { Button } from "@/components/ui/button";
import ContractTemplates from "./ContractTemplates";
import { MoreVertical } from "lucide-react";

const templates = [
  {
    title: "Letter of Intent (LOI)",
    description: "Outline preliminary agreements before formal contracts",
    pdfUrl: "/test.pdf",
  },
  {
    title: "Corporate Purchase Agreement (CPA)",
    description: "Govern the terms of the sale of goods or services",
    pdfUrl: "/test.pdf",
  },
];

const TermsManagement = () => {
  return (
    <div className='p-3 border rounded-[16px] bg-white dark:bg-gray-800 dark:border-gray-700'>
      <div className='flex justify-between'>
        <div className='flex gap-2 items-center mb-6'>
          <span className='flex flex-col gap-2'>
            <h2 className='text-lg font-semibold text-gray-900 dark:text-white'>
              Terms Management
            </h2>
            <p className='text-xs text-gray-600 dark:text-gray-300'>
              Manage terms management
            </p>
          </span>
        </div>
        <Button className='' size={"sm"}>
          <MoreVertical className='lg:hidden' />
          <p className='hidden lg:block text-gray-900 dark:text-white'>
            Manage terms management
          </p>
        </Button>
      </div>
      <ContractTemplates templates={templates} />
    </div>
  );
};

export default TermsManagement;
