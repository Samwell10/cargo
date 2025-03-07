import ContractTemplates from "./ContractTemplates";

const templates = [
  {
    title: "Letter of Intent (LOI)",
    description: "Outline preliminary agreements before formal contracts",
    pdfUrl: "/test.pdf",
  },
  {
    title: "Corporate Purchase Agreement (CPA)",
    description: "Govern the terms of the sale of goods or services",
    pdfUrl: "/test.pdf", // Example PDF URL
  },
  {
    title: "Memorandum of Understanding (MOU)",
    description: "Document mutual understanding and intentions",
    pdfUrl: "/test.pdf", // Example PDF URL
  },
];

const CustomTemplates = () => {
  return (
    <div className='p-3 border rounded-[16px] bg-white dark:bg-gray-800 dark:border-gray-700'>
      <div className='flex gap-2 items-center mb-6'>
        <h2 className='text-lg font-semibold text-gray-900 dark:text-white'>
          Custom Templates
        </h2>
        <span className='text-sm text-blue-600 bg-blue-100 px-3 py-1 rounded-full dark:text-blue-400 dark:bg-blue-900'>
          2
        </span>
      </div>
      <ContractTemplates templates={templates} />
    </div>
  );
};

export default CustomTemplates;
