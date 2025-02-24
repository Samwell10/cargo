// components/Milestone.tsx
import React from "react";

interface MilestoneProps {
  cargoStatus: string;
}

const Milestone: React.FC<MilestoneProps> = ({ cargoStatus }) => {
  // Define the ordered steps with dummy date/time values.
  const steps = [
    {
      title: "Contract Signed",
      key: "CONTRACT_SIGNED",
      date: "Date",
      // time: "Dummy Time",
    },
    {
      title: "Goods Packaged",
      key: "GOODS_PACKAGED",
      date: "Date",
      // time: "Dummy Time",
    },
    {
      title: "Shipped",
      key: "SHIPPED",
      date: "Date",
      // time: "Dummy Time",
    },
    {
      title: "On Transit",
      key: "ON_TRANSIT",
      date: "Date",
      // time: "Dummy Time",
    },
    {
      title: "Delivered",
      key: "DELIVERED",
      date: "Date",
      // time: "Dummy Time",
    },
    {
      title: "Cancelled",
      key: "CANCELLED",
      date: "Date",
      // time: "Dummy Time",
    },
  ];

  const filteredSteps =
    cargoStatus === "CANCELLED"
      ? steps
      : steps.filter((s) => s.key !== "CANCELLED");

  // Determine which steps are complete.
  const milestoneSteps = filteredSteps.map((step, index) => {
    let completed = false;
    if (cargoStatus === "CANCELLED") {
      // When cancelled, only the Cancelled step is complete.
      completed = step.key === "CANCELLED";
    } else {
      // Otherwise, mark all steps up to and including the current cargoStatus as complete.
      const currentIndex = steps.findIndex((s) => s.key === cargoStatus);
      if (currentIndex !== -1) {
        completed = index <= currentIndex;
      }
    }
    return { ...step, completed };
  });

  return (
    <div className='p-4 rounded-[16px] border'>
      <h2 className='font-medium text-gray-800'>Milestones</h2>
      <div className='mt-6 space-y-0'>
        {milestoneSteps.map((milestone, index) => (
          <div key={index} className='flex items-center'>
            {/* Date and Time Column */}
            <div className='w-1/4 text-right pr-4 -mt-8'>
              <div className='text-sm font-medium text-gray-800'>
                {/* {milestone.date} */}
              </div>
              {/* <div className='text-sm text-gray-600'>{milestone.time}</div> */}
            </div>
            {/* Timeline Indicator Column */}
            <div className='flex flex-col items-center mx-4'>
              {/* Circle */}
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  milestone.completed ? "bg-blue-600" : "bg-gray-300"
                }`}
              >
                {milestone.completed ? (
                  <span className='text-white'>✓</span>
                ) : (
                  <span className='text-gray-500'>•</span>
                )}
              </div>
              {/* Connecting Line: only display if not the last step */}
              {index < milestoneSteps.length - 1 && (
                <div
                  className={`w-1 h-8 ${
                    milestone.completed ? "bg-blue-600" : "bg-gray-300"
                  }`}
                ></div>
              )}
            </div>
            {/* Title Column */}
            <div className='w-2/3'>
              <div className='text-gray-800 font-medium -mt-7'>
                {milestone.title}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Milestone;
