import { File, Trash, Plus, Edit } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store"; // adjust the path as needed
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  useGetCargoDocQuery,
  useCreateCargoDocMutation,
  // useDeleteCargoDocMutation,
} from "@/redux/appData";

interface DocumentType {
  id?: string;
  file: string;
}

interface DocumentsProps {
  id: string; // cargo id
}

export default function Documents({ id }: DocumentsProps) {
  // Get the logged-in user from Redux
  const user = useSelector((state: RootState) => state.user);
  const isAgent = user.role.toUpperCase() === "AGENT";

  // Query to fetch documents for the cargo using the id prop
  const {
    data: docsData,
    isLoading,
    error,
    refetch,
  } = useGetCargoDocQuery({ id });

  console.log("docsData", docsData && docsData);

  // Local state for toggling edit mode
  const [editMode, setEditMode] = useState(false);
  // State for document to delete (to be confirmed)
  const [docToDelete, setDocToDelete] = useState<DocumentType | null>(null);
  // State for controlling the "Add Document" modal
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  // State for the selected file to upload
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Mutation hooks for add and delete operations
  const [createCargoDoc, { isLoading: isAdding, error: addError }] =
    useCreateCargoDocMutation();
  // const [deleteCargoDoc, { isLoading: isDeleting, error: deleteError }] =
  //   useDeleteCargoDocMutation();

  // File input ref for the add document modal
  const fileInputRef = useRef<HTMLInputElement>(null);

  // When the user selects a file in the add document modal
  const handleAddDocument = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
    }
  };

  // Upload document and refresh the list
  const handleUploadDocument = async () => {
    if (!selectedFile) return;
    try {
      // Here we assume your API expects JSON; adjust if you need FormData.
      // For example, you might send the file name as a dummy.
      await createCargoDoc({
        id,
        credentials: { file: selectedFile },
      }).unwrap();
      setIsAddModalOpen(false);
      setSelectedFile(null);
      refetch();
    } catch (error) {
      console.error("Add document failed", error);
    }
  };

  // Confirm deletion of a document
  const handleDeleteConfirm = async () => {
    if (!docToDelete) return;
    try {
      // await deleteCargoDoc({ id: docToDelete.id, cargoId: id }).unwrap();
      setDocToDelete(null);
      refetch();
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  // Utility: Get a short display name (first 4 letters + extension)
  const getShortName = (fileName: string): string => {
    const parts = fileName.split(".");
    if (parts.length > 1) {
      const ext = parts.pop();
      const base = parts.join(".");
      return base.substring(0, 4) + (ext ? "." + ext : "");
    }
    return fileName.substring(0, 4);
  };

  // If still loading or error in fetching documents, display appropriate message.
  if (isLoading) return <div>Loading documents...</div>;
  if (error) return <div>Error loading documents.</div>;

  // Assume docsData.data contains an array of DocumentType objects.
  const docs: DocumentType[] = docsData || [];

  return (
    <div className='p-4 rounded-[16px] border'>
      <div className='flex justify-between items-center'>
        <h2 className='font-medium text-gray-800'>Documents</h2>
        {isAgent && (
          <div className='flex space-x-2'>
            {/* Toggle edit mode */}
            <Button variant='outline' onClick={() => setEditMode(!editMode)}>
              <Edit className='w-4 h-4' />
            </Button>
            {/* Open add document modal */}
            <Button variant='outline' onClick={() => setIsAddModalOpen(true)}>
              <Plus className='w-4 h-4' />
            </Button>
          </div>
        )}
      </div>
      <div className='grid grid-cols-3 gap-2 mt-4'>
        {docs.map((doc, index) => (
          <div
            key={doc.id || index}
            className='relative flex items-center mt-2 border rounded-[16px] p-2 gap-2'
          >
            <File className='w-5 h-5' />
            <span>{getShortName(doc.file)}</span>
            {isAgent && editMode && (
              <button
                onClick={() => setDocToDelete(doc)}
                className='absolute top-1 right-1 text-red-500'
              >
                <Trash className='w-4 h-4' />
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={!!docToDelete}
        onOpenChange={(open) => {
          if (!open) setDocToDelete(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this document?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            {/* <Button onClick={handleDeleteConfirm} disabled={isDeleting}>
              {isDeleting ? "Deleting..." : "Yes"}
            </Button> */}
            <Button variant='outline' onClick={() => setDocToDelete(null)}>
              No
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Document Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Document</DialogTitle>
            <DialogDescription>Select a file to upload.</DialogDescription>
          </DialogHeader>
          {/* File input for adding document */}
          <input
            type='file'
            ref={fileInputRef}
            onChange={handleAddDocument}
            className='mb-4'
          />
          <DialogFooter>
            <Button
              onClick={handleUploadDocument}
              disabled={isAdding || !selectedFile}
            >
              {isAdding ? "Uploading..." : "Upload"}
            </Button>
            <Button variant='outline' onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
