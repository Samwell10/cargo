"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Loader2, Truck } from "lucide-react";
import { cn } from "@/lib/utils";

interface LoaderDialogProps {
  isLoading: boolean;
  title: string;
}

export default function LoaderDialog({ isLoading, title }: LoaderDialogProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isLoading) {
      setProgress(0); // Reset progress when loading starts
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            if (interval) clearInterval(interval);
            return 100;
          }
          return prev + 10; // Adjust speed by changing this value
        });
      }, 500); // Adjust interval speed
    } else {
      setProgress(100); // Ensure it reaches 100% when loading is complete
      setTimeout(() => setProgress(0), 500); // Reset progress after a short delay
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isLoading]);

  return (
    <Dialog open={isLoading}>
      <DialogContent
        hideClose={true}
        className='flex flex-col items-center justify-center sm:max-w-[280px] rounded-2xl bg-[#111] text-white shadow-md p-10'
      >
        {/* Rotating Circular Loader */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className='relative flex items-center justify-center'
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className='absolute border-[4px] border-gray-700 border-t-primary rounded-full w-[50px] h-[50px]'
          />
          <span className='text-xs font-semibold'>{progress}%</span>
        </motion.div>

        {/* Preparing Groupage Button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
          className={cn(
            "mt-4 flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-lg text-white font-medium shadow-md"
          )}
        >
          <Truck className='w-4 h-4' />
          {title}
        </motion.button>
      </DialogContent>
    </Dialog>
  );
}
