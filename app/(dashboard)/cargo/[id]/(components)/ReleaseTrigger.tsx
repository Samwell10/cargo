// components/ReleaseTrigger.tsx
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store"; // Adjust path as necessary

interface Trigger {
  title: string;
  status: string;
  time: string;
}

interface ReleaseTriggerProps {
  status: string;
  triggers: Trigger[];
}

const ReleaseTrigger: React.FC<ReleaseTriggerProps> = ({
  status,
  triggers,
}) => {
  // Get the logged-in user from the Redux store
  const user = useSelector((state: RootState) => state.user);
  const isClient = user.role.toUpperCase() === "CLIENT";

  // Initialize local state for triggers to allow client-side updates.
  const [localTriggers, setLocalTriggers] = useState<Trigger[]>(triggers);

  // Compute the overall status based on whether all triggers are met.
  const allMet = localTriggers.every((trigger) => trigger.status === "Met");
  const overallStatus = allMet ? "Completed" : "Pending";

  // Handler to mark a trigger as met. Once marked, it cannot be changed.
  const handleMarkMet = (index: number) => {
    if (localTriggers[index].status === "Met") return;
    const updatedTriggers = [...localTriggers];
    updatedTriggers[index] = { ...updatedTriggers[index], status: "Met" };
    setLocalTriggers(updatedTriggers);
  };

  return (
    <div className='p-4 rounded-[16px] border'>
      <div className='flex justify-between items-center'>
        <h2 className='font-medium text-gray-800'>Release Trigger</h2>
        <span
          className={`px-2 py-1 rounded text-sm ${
            overallStatus === "Pending"
              ? "bg-yellow-100 text-yellow-600"
              : "bg-green-100 text-green-600"
          }`}
        >
          {overallStatus}
        </span>
      </div>
      <div className='mt-4'>
        {localTriggers.map((trigger, index) => (
          <div key={index} className='flex justify-between items-center mb-4'>
            <div className='text-gray-800'>{trigger.title}</div>
            <div className='flex items-center space-x-4'>
              {isClient && trigger.status !== "Met" ? (
                <button
                  onClick={() => handleMarkMet(index)}
                  className='text-sm px-2 py-1 rounded bg-blue-100 text-blue-600'
                >
                  Mark as Met
                </button>
              ) : (
                <span
                  className={`text-sm px-2 py-1 rounded ${
                    trigger.status === "Met"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {trigger.status}
                </span>
              )}
              <div className='text-gray-500 text-sm'>{trigger.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReleaseTrigger;
