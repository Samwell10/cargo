// components/ReleaseTrigger.tsx
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store"; // Adjust path as necessary
import { Loader2 } from "lucide-react";
import {
  useGetMilestonesQuery,
  useUpdateMilestoneMutation,
} from "@/redux/appData"; // Adjust path as needed

interface ReleaseTriggerProps {
  contract_uid: string;
}

const ReleaseTrigger: React.FC<ReleaseTriggerProps> = ({ contract_uid }) => {
  // Get logged-in user and allow only CLIENT to mark milestones as met
  const user = useSelector((state: RootState) => state.user);
  const isClient = user.role.toUpperCase() === "CLIENT";

  // Fetch milestones for the contract
  const {
    data: milestones,
    isLoading,
    error,
    refetch,
  } = useGetMilestonesQuery({ contract_uid });

  // Mutation hook to update a milestone
  const [updateMilestone, {isLoading: isUpdating}] = useUpdateMilestoneMutation();

  // Local state for showing loader on the milestone being updated
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  if (isLoading) return <div>Loading milestones...</div>;
  if (error || !milestones)
    return <div>Error loading milestones. Please try again.</div>;

  // Assuming milestones.data is an ordered array of milestone objects.
  const orderedMilestones = milestones.data;

  // Find the index of the first incomplete milestone.
  // This milestone is the only one that can be marked as met.
  const firstIncompleteIndex = orderedMilestones.findIndex(
    (ms: any) => !ms.is_completed
  );

  // Overall status is "Completed" only if every milestone is marked as completed.
  const overallCompleted = orderedMilestones.every(
    (ms: any) => ms.is_completed
  );
  const overallStatus = overallCompleted ? "Completed" : "Pending";

  // Handler to mark a milestone as met (only for the first incomplete milestone)
  const handleMarkMet = async (milestoneId: number) => {
    setUpdatingId(milestoneId);
    try {
      await updateMilestone({
        id: milestoneId,
        contract_uid,
        credentials: { is_completed: true },
      }).unwrap();
      refetch();
    } catch (err) {
      console.error("Failed to update milestone:", err);
    } finally {
      setUpdatingId(null);
    }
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
      <div className='mt-4 space-y-4'>
        {orderedMilestones.map((ms: any, index: number) => (
          <div key={ms.id} className='flex justify-between items-center'>
            <div className='text-gray-800'>{ms.description}</div>
            <div className='flex items-center space-x-4'>
              {isClient &&
              index === firstIncompleteIndex &&
              !ms.is_completed ? (
                <button
                  onClick={() => handleMarkMet(ms.id)}
                  className='text-sm px-2 py-1 rounded bg-blue-100 text-blue-600 flex items-center gap-1'
                >
                  {updatingId === ms.id ? (
                    <Loader2 className='animate-spin w-4 h-4' />
                  ) : (
                    "Mark as Met"
                  )}
                </button>
              ) : (
                <span
                  className={`text-sm px-2 py-1 rounded ${
                    ms.is_completed
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {ms.is_completed ? "Met" : "Not Met"}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReleaseTrigger;
