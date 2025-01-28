import Image from "next/image";
import React from "react";
import CameraModal from "./CameraModal";
import { Button } from "@/components/ui/button";

export default function Live({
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
  return (
    <div className='w-full flex flex-col gap-5'>
      <div>
        <h1 className='text-xl lg:text-[40px] font-medium mb-4 font-satoshi'>
          KYC Verification
        </h1>
        <p className='text-sm text-gray-500 mb-6'>
          Capture a photo of you with your ID and submit for verification. Click
          save when you&apos;re done.
        </p>
      </div>

      <div className='flex flex-col gap-5 items-center justify-center w-[300px] h-[300px] mx-auto'>
        <Image
          className='w-full h-full rounded-lg'
          src='/images/kyc.png'
          alt='Captured'
          width={100}
          height={100}
        />
      </div>
      <Button className='w-full' onClick={() => setOpen(true)}>
        Capture
      </Button>
      <CameraModal
        setIsLive={setIsLive}
        open={open}
        setOpen={(open) => setOpen(open)}
        setFaceCapture={setFaceCapture}
        faceCapture={faceCapture}
      />
    </div>
  );
}
