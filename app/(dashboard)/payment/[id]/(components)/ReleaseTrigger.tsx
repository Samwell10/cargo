// components/ReleaseTrigger.tsx
import React from "react";

interface ReleaseTriggerProps {
  status: string;
  triggers: { title: string; status: string; time: string }[];
}

const ReleaseTrigger: React.FC<ReleaseTriggerProps> = ({
  status,
  triggers,
}) => {
  return (
    <div className="p-4 rounded-[16px] border">
      <div className="flex justify-between items-center">
        <h2 className="font-medium text-gray-800">Release Trigger</h2>
        <span
          className={`px-2 py-1 rounded text-sm ${
            status === "Pending"
              ? "bg-yellow-100 text-yellow-600"
              : "bg-green-100 text-green-600"
          }`}
        >
          {status}
        </span>
      </div>
      <div className="mt-4">
        {triggers.map((trigger, index) => (
          <div key={index} className="flex justify-between items-center mb-4">
            <div className="text-gray-800">{trigger.title}</div>
            <div className="flex items-center space-x-4">
              <span
                className={`text-sm px-2 py-1 rounded ${
                  trigger.status === "Met"
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {trigger.status}
              </span>
              <div className="text-gray-500 text-sm">{trigger.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReleaseTrigger;
