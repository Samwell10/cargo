"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { File } from "lucide-react";
import { Viewer, Worker } from "@react-pdf-viewer/core";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import "@react-pdf-viewer/core/lib/styles/index.css";
import { ContractTemplatesProps } from "@/lib/types";



const ContractTemplates = ({ templates }: ContractTemplatesProps) => {
  const [selectedPdf, setSelectedPdf] = useState<string | null>(null);

  return (
    <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
      {templates.map((template, index) => (
        <Dialog key={index}>
          <DialogTrigger asChild>
            <div
              className='border rounded-lg p-4 flex items-start gap-2 hover:shadow-lg transition bg-white dark:bg-[#242424] dark:border-gray-700 cursor-pointer'
              onClick={() => setSelectedPdf(template.pdfUrl)}
            >
              <div className='p-3 bg-gray-100 rounded-full dark:bg-gray-700'>
                <File className='text-gray-600 dark:text-gray-300 w-5 h-5' />
              </div>
              <div>
                <h3 className='font-medium text-base text-gray-900 dark:text-white'>
                  {template.title}
                </h3>
                <p className='text-xs text-gray-600 dark:text-gray-300'>
                  {template.description}
                </p>
              </div>
            </div>
          </DialogTrigger>

          <DialogContent className='max-w-2xl'>
            <DialogTitle className="sr-only">tets</DialogTitle>
            <h2 className='text-lg font-semibold text-gray-900 dark:text-white'>
              {template.title}
            </h2>
            <div className='overflow-y-auto h-[500px] w-full border'>
              {selectedPdf ? (
                <Worker workerUrl='https://unpkg.com/pdfjs-dist@3.4.120/build/pdf.worker.js'>
                  <div>
                    <Viewer fileUrl={selectedPdf} />
                  </div>
                </Worker>
              ) : (
               
                <p className='text-gray-500'>No PDF selected.</p>
              )}
            </div>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
};

export default ContractTemplates;
