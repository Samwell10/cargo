// "use client";

// import React from "react";
// import { Button } from "@/components/ui/button";

// interface Agent {
//   id: number;
//   name: string;
//   size?: string;
//   price?: string;
// }

// interface GroupageProps {
//   title: string;
//   sizeRange: string;
//   priceRange: string;
//   agents: Agent[];
//   onNext: () => void;
//   onBack: () => void;
// }

// const Groupage: React.FC<GroupageProps> = ({
//   title,
//   sizeRange,
//   priceRange,
//   agents,
//   onNext,
//   onBack,
// }) => {
//   return (
//     <div className='bg-[#121212] text-white p-4 rounded-lg w-full max-w-5xl mx-auto'>
//       {/* Header */}
//       <div className='flex justify-between items-center mb-4'>
//         <h2 className='text-xl font-semibold'>{title}</h2>
//         <div className='flex gap-4'>
//           <div className='bg-gray-800 px-4 py-2 rounded-md'>{sizeRange}</div>
//           <div className='bg-gray-800 px-4 py-2 rounded-md'>{priceRange}</div>
//         </div>
//       </div>

//       {/* Grid Layout */}
//       <div className='grid grid-cols-4 gap-2 bg-[#1A1A1A] p-4 rounded-md relative'>
//         {agents.map((agent) => (
//           <div
//             key={agent.id}
//             className={`relative bg-[#222] rounded-md flex items-center justify-center p-4 ${
//               agent.size
//                 ? "border border-gray-700"
//                 : "border-dashed border-gray-600"
//             }`}
//             style={{ minHeight: "120px" }}
//           >
//             {agent.name && (
//               <div className='absolute top-2 left-2 bg-gray-700 px-2 py-1 rounded text-sm'>
//                 {agent.name}
//               </div>
//             )}
//             {agent.size && agent.price && (
//               <div className='absolute bottom-2 left-2 bg-gray-800 px-3 py-2 rounded text-xs'>
//                 <p>{agent.size}</p>
//                 <p>{agent.price}</p>
//               </div>
//             )}
//             {!agent.name && <div className='text-gray-500'>+</div>}
//           </div>
//         ))}
//       </div>

//       {/* Footer */}
//       <div className='flex justify-between items-center mt-4'>
//         <Button onClick={onBack} variant='ghost' className='bg-gray-800 px-6'>
//           Back
//         </Button>
//         <Button onClick={onNext} className='bg-blue-600 px-6'>
//           Next
//         </Button>
//       </div>
//     </div>
//   );
// };

// export default Groupage;



"use client";

import React from "react";
import { Button } from "@/components/ui/button";

interface Agent {
  id: number;
  height: number;
  width: number;
  breadth: number;
  volume: number;
  price: number;
}

interface GroupageProps {
  containerUid: string;
  maxVolume: number;
  agentsData: Agent[];
  onNext: () => void;
  onBack: () => void;
}

const Groupage: React.FC<GroupageProps> = ({
  containerUid,
  maxVolume,
  agentsData,
  onNext,
  onBack,
}) => {
  return (
    <div className='bg-[#121212] text-white p-4 rounded-lg w-full max-w-5xl mx-auto'>
      {/* Header */}
      <div className='flex justify-between items-center mb-4'>
        <h2 className='text-xl font-semibold'>Container {containerUid}</h2>
      </div>

      {/* Grid Layout */}
      <div className='grid grid-cols-4 gap-2 bg-[#1A1A1A] p-4 rounded-md relative h-64'>
        {agentsData.map((agent, index) => {
          const widthPercentage = (agent.volume / maxVolume) * 100;

          return (
            <div
              key={agent.id}
              className='relative bg-[#222] rounded-md flex items-center justify-center p-4 border border-gray-700'
              style={{ width: `${widthPercentage}%`, height: "80%" }}
            >
              <div className='absolute top-2 left-2 bg-gray-700 px-2 py-1 rounded text-sm'>
                Agent {agent.id}
              </div>
              <div className='absolute bottom-2 left-2 bg-gray-800 px-3 py-2 rounded text-xs'>
                <p>Volume: {agent.volume}</p>
                <p>${agent.price}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className='flex justify-between items-center mt-4'>
        <Button onClick={onBack} variant='ghost' className='bg-gray-800 px-6'>
          Back
        </Button>
        <Button onClick={onNext} className='bg-blue-600 px-6'>
          Next
        </Button>
      </div>
    </div>
  );
};

export default Groupage;