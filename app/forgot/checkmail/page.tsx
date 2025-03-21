"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useVerifyEmailMutation } from "@/redux/appData";

export default function verifyforgot() {
    const router = useRouter();
  return (
    <div className='flex flex-col items-center justify-center h-screen max-w-md mx-auto'>
        <div className='text-center'>
          <h1 className='text-2xl font-semibold mb-4'>
            Reset Mail Successfully!
          </h1>
          <p className='text-gray-500 mb-6'>
            Check Your email for Reset Password Link. You can now log in to
            your account.
          </p>
          <Button onClick={() => router.push("/login")} className='w-full'>
            Go to Login
          </Button>
        </div>
    </div>
  );
}
