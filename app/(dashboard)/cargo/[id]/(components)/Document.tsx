import { File, Trash, Plus, Edit } from "lucide-react";
import React, { useRef, useState } from "react";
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
// Assume these mutation hooks are defined in your RTK Query API slice:
// import {
//   useDeleteDocumentMutation,
//   useAddDocumentMutation,
// } from "@/redux/appData";

interface DocumentType {
  id?: string;
  name: string;
  link: string;
}

interface DocumentProps {
  documents: DocumentType[];
}

const Documents: React.FC<DocumentProps> = ({
  documents: initialDocuments,
}) => {
  // Get the logged-in user from Redux
  const user = useSelector((state: RootState) => state.user);
  const isAgent = user.role.toUpperCase() === "AGENT";

  // Manage local copy of documents (if you want to update the UI immediately on delete/add)
  const [docs, setDocs] = useState<DocumentType[]>(initialDocuments);
  const [editMode, setEditMode] = useState(false);
  // docToDelete holds the document the agent wants to delete.
  const [docToDelete, setDocToDelete] = useState<DocumentType | null>(null);

  // Hooks for delete and add operations
  // const [deleteDocument, { isLoading: isDeleting, error: deleteError }] =
  //   useDeleteDocumentMutation();
  // const [addDocument, { isLoading: isAdding, error: addError }] =
  //   useAddDocumentMutation();

  // For file input (adding a document)
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Confirm deletion of a document
  const handleDeleteConfirm = async () => {
    if (!docToDelete) return;
    try {
      console.log("Deleting document", docToDelete);
      // Call your delete endpoint; assumes you send the document id.
      // await deleteDocument({ id: docToDelete.id }).unwrap();
      // Remove the document from local state.
      setDocs((prev) => prev.filter((doc) => doc.id !== docToDelete.id));
      setDocToDelete(null);
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  // Handle file input change to add a new document
  const handleAddDocument = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const formData = new FormData();
      formData.append("file", file);
      try {
        console.log(formData);
        // Call your add endpoint; adjust as needed.
        // const newDoc = await addDocument(formData).unwrap();
        // Assume newDoc has id, name, and link.
        // setDocs((prev) => [...prev, newDoc]);
      } catch (error) {
        console.error("Add document failed", error);
      }
    }
  };

  return (
    <div className='p-4 rounded-[16px] border'>
      <div className='flex justify-between items-center'>
        <h2 className='font-medium text-gray-800'>Documents</h2>
        {isAgent && (
          <div className='flex space-x-2'>
            {/* Toggle edit mode to show/hide delete icons */}
            <Button variant='outline' onClick={() => setEditMode(!editMode)}>
              <Edit className='w-4 h-4' />
            </Button>
            {/* Trigger file input to add a new document */}
            <Button
              variant='outline'
              onClick={() => fileInputRef.current?.click()}
            >
              <Plus className='w-4 h-4' />
            </Button>
            <input
              type='file'
              ref={fileInputRef}
              className='hidden'
              onChange={handleAddDocument}
            />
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
            <span>{doc.name}</span>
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
      {/* {deleteError && (
        <p className='text-red-500 mt-2'>Error: {deleteError.message}</p>
      )}
      {addError && (
        <p className='text-red-500 mt-2'>Error: {addError.message}</p>
      )} */}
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
    </div>
  );
};

export default Documents;
