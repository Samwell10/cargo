// @ts-nocheck
"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ISmartContract } from "@/lib/types";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontalIcon, FileDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import MilestoneCell from "../MilestoneCell";
import {
  useDeleteContractMutation,
  useUploadSignedDocMutation,
} from "@/redux/appData";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RootState } from "@/redux/store";

import { useSelector } from "react-redux";
import { toast } from "sonner";



const priorityColors: Record<string, string> = {
  FAILED: "bg-[#FD6321]", // Red for High priority
  SIGNED_BY_CLIENT: "bg-[#129E85]", // Yellow for Medium priority
  PENDING: "bg-[#4759FF]", // Blue for Low priority
};
const prioritybgColors: Record<string, string> = {
  FAILED: "bg-[#FD632152]", // Red for High priority
  SIGNED_BY_CLIENT: "bg-[#129E8514]", // Yellow for Medium priority
  PENDING: "bg-[#4759FF52]", // Blue for Low priority
};

export const smartContractColumns: ColumnDef<ISmartContract>[] = [
  {
    accessorKey: "uid",
    header: "ID",
  },
  {
    accessorKey: "client_data",
    header: "Parties",
    cell: ({ row }) => {
      const clientData = row.original?.client_data || {};
      const freightAgentData = row.original?.freight_agent_data || {};

      const clientName =
        clientData?.name || clientData?.name || "Unknown Client";
      const freightAgentName =
        freightAgentData?.name || "Unknown Freight Agent";

      // Function to truncate text
      const truncate = (text, maxLength = 10) => {
        return text.length > maxLength
          ? text.substring(0, maxLength) + "..."
          : text;
      };

      return `${truncate(clientName)} and ${truncate(freightAgentName)}`;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string; // Ensure it's a string
      const colorClass = priorityColors[status] || "bg-gray-400";
      const bgcolorClass = prioritybgColors[status] || "bg-gray-400";
      // Define a mapping of statuses to colors
      const statusColorMap: Record<string, string> = {
        DRAFT: "status_blue",
        ACTIVE: "status_blue",
        COMPLETED: "status_green",
        CANCELLED: "status_red",
      };

      // Get the color class or default to "status_grey"
      const statusColor = statusColorMap[status] || "status_grey";

      // Capitalize first letter of the status
      const capitalizedStatus =
        status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();

      return (
        <Button
          variant='outline'
          size='sm'
          type='button'
          className='flex items-center gap-2 rounded-[16px]'
        >
          <div className={`w-3 h-3 rounded-full flex items-center justify-center ${bgcolorClass}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${colorClass}`} />
          </div>
          {capitalizedStatus}
        </Button>
      );
    },
  },
  {
    accessorKey: "milestone",
    header: "Milestone",
    cell: ({ row }) => <MilestoneCell contractUid={row.original.uid} />,
  },
  {
    accessorKey: "document",
    header: "Document",
    cell: ({ row }) => {
      const documentUrl = row.original.document;
      if(documentUrl == null){
        return 
      };
      const filename = documentUrl?.split("/").pop();
      
      const handleDownload = () => {
        if(documentUrl){
          const strippedUrl = row.original.document.replace(
            /^\/?image\/upload\//,
            ""
          );
          window.open(strippedUrl, "_blank");
        };
      };
      return (
        <div
          onClick={handleDownload}
          className='w-[auto] flex items-center overflow-hidden p-[12px] gap-4 rounded-[999px] bg-[#FAFAFA] border border-[#EAECF0]'
        >
          <div className={`w-[32px] h-[32px] rounded-full flex items-center justify-center bg-[#FFFFFF] border border-[#EAECF0]`}>
            <FileDown className="w-3 h-3"/>
          </div>
          {filename}
        </div>
      );
    },
  },
  {
    accessorKey: "created_at",
    header: "Created",
    cell: ({ row }) => {
      return(
        <p> {new Date(row.original.created_at).toLocaleDateString('en-US', {
          day: '2-digit',
          month: 'long',
          year: 'numeric',
        })}</p>
      )
    }
  },
  // {
  //   accessorKey: "document",
  //   header: "Document",
  //   cell: ({ row }) => {
  //     return (
  //       <span className='rounded-[16px] border p-2'>
  //         {row.getValue("document")}
  //       </span>
  //     );
  //   },
  // },

  // {
  //   accessorKey: "releaseSchedule",
  //   header: "Release Schedule",
  //   cell: ({ row }) => {
  //     const date = row.getValue("releaseSchedule");

  //     let formattedDate = "N/A"; // Default if value is missing or invalid

  //     if (typeof date === "string" && !isNaN(Date.parse(date))) {
  //       formattedDate = new Intl.DateTimeFormat("en-GB", {
  //         dateStyle: "medium",
  //       }).format(new Date(date));
  //     }

  //     return <span>{formattedDate}</span>;
  //   },
  // },
  {
    id: "actions",
    cell: ({ row }) => {
      const contract = row.original;
      const [openUpload, setOpenUpload] = useState(false);
      const [openDelete, setOpenDelete] = useState(false);
      const [selectedFile, setSelectedFile] = useState(null);
      const user = useSelector((state: RootState) => state.user);

      // Mutation hooks for upload and delete
      const [uploadSignedDoc, { isLoading: isUploading, error: uploadError }] =
        useUploadSignedDocMutation();
      const [
        deleteContract,
        {
          isLoading: isDeleting,
          error: deleteError,
          isSuccess: isSuccessDelete,
        },
      ] = useDeleteContractMutation();

      const handleDownload = () => {
        const strippedUrl = contract.document.replace(
          /^\/?image\/upload\//,
          ""
        );
        window.open(strippedUrl, "_blank");
      };

      const handleFileChange = (event) => {
        setSelectedFile(event.target.files[0]);
      };

      const handleUpload = async () => {
        if (!selectedFile) return;
        try {
          const response = await uploadSignedDoc({
            uid: contract.uid,
            document: selectedFile,
          }).unwrap();
          console.log("Upload response:", response);
          setOpenUpload(false); // Close the modal on successful upload.
        } catch (error) {
          console.error("Upload failed:", error);
        }
      };

      const handleDelete = async () => {
        try {
          await deleteContract({ uid: contract.uid }).unwrap();
          // console.log("Delete response:", response);
          // setOpenDelete(false); // Close the delete modal on success.
        } catch (error) {
          console.error("Delete failed:", error);
        }
      };

      useEffect(() => {
        if (isSuccessDelete) {
          setOpenDelete(false);
          toast.success("contract deleted successfully");
        }
      }, [isSuccessDelete]);

      return (
        <>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant='ghost' className='h-8 w-8 p-0'>
                <span className='sr-only'>Open menu</span>
                <MoreHorizontalIcon />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end'>
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleDownload}>
                Download Contract
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setOpenUpload(true)}>
                Upload Signed Contract
              </DropdownMenuItem>

              <DropdownMenuItem>
                <Link href={`/communication/rooms/${contract.uid}`}>
                  Message Client
                </Link>
              </DropdownMenuItem>
              {user && contract.status === "DRAFT" && (
                <>
                  <DropdownMenuItem>
                    <Link href={`contract/contract-creation/${contract.uid}`}>
                      Edit Contract
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setOpenDelete(true)} className="text-red-500">
                    Delete Contract
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Upload Dialog */}
          <Dialog open={openUpload} onOpenChange={setOpenUpload}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Upload Signed Contract</DialogTitle>
                <DialogDescription>
                  Please select a file and click upload. The document will be
                  uploaded before closing.
                </DialogDescription>
              </DialogHeader>
              <input type='file' onChange={handleFileChange} />
              {uploadError && (
                <p className='text-red-500 mt-2'>{uploadError.message}</p>
              )}
              <DialogFooter>
                <Button
                  onClick={handleUpload}
                  disabled={!selectedFile || isUploading}
                >
                  {isUploading ? "Uploading..." : "Upload"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Delete Confirmation Dialog */}
          <Dialog open={openDelete} onOpenChange={setOpenDelete}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Confirm Deletion</DialogTitle>
                <DialogDescription>
                  Are you sure you want to delete this contract?
                </DialogDescription>
              </DialogHeader>
              {deleteError && (
                <p className='text-red-500 mt-2'>{deleteError.message}</p>
              )}
              <DialogFooter>
                <Button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className='mr-2'
                >
                  {isDeleting ? "Deleting..." : "Yes"}
                </Button>
                <Button variant='outline' onClick={() => setOpenDelete(false)}>
                  No
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </>
      );
    },
  },
];
