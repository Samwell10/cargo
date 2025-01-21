// components/Milestone.tsx
import React from "react";

interface MilestoneProps {
  milestones: {
    date: string;
    time: string;
    title: string;
    description?: string;
    completed: boolean;
  }[];
}

const Milestone: React.FC<MilestoneProps> = ({ milestones }) => {
  return (
    <div className="p-4 rounded-[16px] border">
      <h2 className="font-medium text-gray-800">Milestones</h2>
      <div className="mt-6 space-y-6">
        {milestones.map((milestone, index) => (
          <div key={index} className="flex items-start">
            {/* Left Column: Date and Time */}
            <div className=" text-right pr-4">
              <div className="text-sm font-medium text-gray-800">
                {milestone.date}
              </div>
              <div className="text-sm text-gray-600">{milestone.time}</div>
            </div>

            {/* Middle Column: Step Indicator */}
            <div className="relative w-10 flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  milestone.completed ? "bg-blue-600" : "bg-gray-300"
                }`}
              >
                {milestone.completed ? (
                  <span className="text-white">✓</span>
                ) : (
                  <span className="text-gray-500">•</span>
                )}
              </div>
              {index < milestones.length - 1 && (
                <div className="min-h-10 absolute top-full w-[3px] bg-blue-600 h-full"></div>
              )}
            </div>

            {/* Right Column: Title and Description */}
            <div className="w-3/4 pl-4">
              <div className="text-gray-800 font-medium">{milestone.title}</div>
              {milestone.description && (
                <div className="text-sm text-gray-600 mt-1">
                  {milestone.description}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Milestone;
