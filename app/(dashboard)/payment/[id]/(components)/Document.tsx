// components/Documents.tsx
import { File } from "lucide-react";
import React from "react";

interface DocumentProps {
  documents: { name: string; link: string }[];
}

const Documents: React.FC<DocumentProps> = ({ documents }) => {
  return (
    <div className="p-4 rounded-[16px] border">
      <h2 className="font-medium text-gray-800">Documents</h2>
      <div className="grid grid-cols-3">
        {documents.map((doc, index) => (
          <div
            key={index}
            className="flex items-center mt-2 border rounded-[16px] p-2 gap-2"
          >
            <File /> <span className="">{doc.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Documents;
