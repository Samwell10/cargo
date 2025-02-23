// @ts-nocheck
"use client";
import { useGetMilestonesQuery } from "@/redux/appData";

export default function MilestoneCell({
  contractUid,
}: {
  contractUid: string;
}) {
  const {
    data: milestones,
    isLoading,
    error,
  } = useGetMilestonesQuery({ contract_uid: contractUid });
console.log(contractUid)
  if (isLoading) return <span>Loading...</span>;
  if (error) return <span>Error loading milestone</span>;

  console.log("milestones", milestones);

  // Assuming the "current" milestone is the first one not completed:
  const currentMilestone = milestones && milestones?.data?.find(
    (milestone) => !milestone.is_completed
  );

  return (<span>
      {currentMilestone ? currentMilestone.description : "No active milestone"}
    </span>
  );
}
