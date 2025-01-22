import { ContractTemplatesProps } from "@/lib/types";
import { File } from "lucide-react"; // Assuming you're using the Lucide React icons



const ContractTemplates = ({ templates }: ContractTemplatesProps) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {templates.map((template, index) => (
        <div
          key={index}
          className="border rounded-lg p-4 flex items-start gap-2 hover:shadow-lg transition bg-white dark:bg-gray-800 dark:border-gray-700"
        >
          <div className="p-3 bg-gray-100 rounded-full dark:bg-gray-700">
            <File className="text-gray-600 dark:text-gray-300 w-5 h-5" />
          </div>
          <div>
            <h3 className="font-medium text-base text-gray-900 dark:text-white">
              {template.title}
            </h3>
            <p className="text-xs text-gray-600 dark:text-gray-300">
              {template.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContractTemplates;
