import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { base64ToFile } from "@/lib/utils";
import { Camera } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function CameraModal({
  open,
  setOpen,
  setIsLive,
  faceCapture,
  setFaceCapture,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  setIsLive: (isLive: boolean) => void;
  faceCapture: File | null;
  setFaceCapture: (faceCapture: File | null) => void;
}) {
  const [photo, setPhoto] = useState<string | null>(null); // To store the captured photo
  const videoRef = useRef<HTMLVideoElement | null>(null); // Reference to the video element
  const canvasRef = useRef<HTMLCanvasElement | null>(null); // Reference to the canvas for capturing the image

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        console.log("Webcam started...");
      }
    } catch (err) {
      console.error("Error accessing the camera: ", err);
    }
  };

  useEffect(() => {
    if (open) {
      // Start the webcam when the modal opens
      startCamera();
    } else {
      // Stop the webcam when the modal closes
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        const tracks = stream.getTracks();
        tracks.forEach((track) => track.stop());
      }
    }

    return () => {
      // Clean up camera stream when the component unmounts or modal is closed
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        const tracks = stream.getTracks();
        tracks.forEach((track) => track.stop());
      }
    };
  }, [open]);

  const captureImage = () => {
    console.log("Capture image function triggered");
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      // Ensure the canvas dimensions match the video dimensions
      if (video.videoWidth && video.videoHeight) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        // Draw the video frame on the canvas
        ctx?.drawImage(video, 0, 0, canvas.width, canvas.height);

        // Get the image data from the canvas

        const imageData = canvas.toDataURL("image/png");
        if (imageData) {
          setPhoto(imageData);
          const file = base64ToFile(imageData, "face_capture.png");

          setFaceCapture(file);
          console.log("Captured photo: ", imageData, file);
        } else {
          console.error("Failed to capture image.");
        }
      } else {
        console.error("Video dimensions not available.");
      }
    } else {
      console.error("Video or canvas reference is missing.");
    }
  };

  const handleRetake = () => {
    // Reset the photo and restart the camera
    setPhoto(null);
    setFaceCapture(null);
    if (videoRef.current) {
      videoRef.current.srcObject = null; // Stop the current video stream
    }
    startCamera(); // Restart the camera stream
  };

  const handleProceed = () => {
    // Here you can handle the submission or process with the captured photo.
    console.log("Proceed with photo: ", photo);
    localStorage.setItem("faceCapture", JSON.stringify(photo)); // Save the photo to local storage
    setOpen(false); // Close modal after proceed
    setIsLive(false); // Move to the next step
  };

  return (
    <Dialog open={open} onOpenChange={setOpen} modal>
      <DialogContent className='sm:max-w-[425px] lg:max-w-[600px]'>
        <DialogHeader>
          <DialogTitle className='sr-only'>
            Take a photo for verification
          </DialogTitle>
          <DialogDescription className='sr-only'>
            Capture a photo of you with your ID and submit for verification.
            Click save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>

        <div className='space-y-4'>
          {/* Video feed from webcam */}
          {!photo ? (
            <div className='flex justify-center'>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className='w-full h-auto rounded-lg'
              ></video>
            </div>
          ) : (
            <div className='flex justify-center'>
              {/* Display captured photo */}
              <img
                src={photo}
                alt='Captured'
                className='w-full h-auto rounded-lg'
              />
            </div>
          )}

          {/* Canvas element to capture the video frame (hidden) */}
          <canvas ref={canvasRef} style={{ display: "none" }}></canvas>

          {/* Display capture button or retake/proceed options */}
          {!photo ? (
            <div className='flex justify-center bg-primary dark:bg-white dark:text-primary text-white rounded-full w-10 h-10 items-center mx-auto'>
              {/* Camera icon */}
              <Camera
                className='w-6 h-6'
                onClick={captureImage}
                style={{ cursor: "pointer" }}
              />
            </div>
          ) : (
            <div className='flex justify-between'>
              <Button onClick={handleRetake} variant='outline'>
                Retake
              </Button>
              <Button onClick={handleProceed}>Proceed</Button>
            </div>
          )}
        </div>

        {/* <DialogFooter>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </DialogFooter> */}
      </DialogContent>
    </Dialog>
  );
}
