"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useVerifyEmailMutation } from "@/redux/appData";

export default function VerifyPage({
  uid,
  token,
}: {
  uid: string;
  token: string;
}) {
  const router = useRouter();
  const [globalError, setGlobalError] = useState<string>("");

  const [verifyEmail, { isLoading: isLoadingVerify }] =
    useVerifyEmailMutation();
  // const [requestNewLink, { isLoading: isLoadingNewLink }] =
  //   useRequestNewLinkMutation();
  const isLoadingNewLink = false;

  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const handleVerification = async () => {
      if (!uid || !token) {
        setGlobalError("Invalid verification link.");
        return;
      }

      try {
        const response = await verifyEmail({ uid, token }).unwrap();
        if (response?.status) {
          setIsSuccess(true);
          toast.success("Email verification successful!");
        } else {
          setGlobalError(
            response?.message || "Verification failed. Please try again."
          );
        }
      } catch (error) {
        setGlobalError("An unexpected error occurred. Please try again.");
      }
    };

    handleVerification();
  }, [uid, token, verifyEmail]);

  const handleRequestNewLink = async () => {
    setGlobalError("");

    try {
      // const response = await requestNewLink({ uid }).unwrap();
      // if (response?.status) {
      //   toast.success("A new verification link has been sent to your email.");
      // } else {
      //   setGlobalError(
      //     response?.message || "Failed to send a new link. Please try again."
      //   );
      // }
    } catch (error) {
      setGlobalError("An unexpected error occurred. Please try again.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen max-w-md mx-auto">
      {isLoadingVerify ? (
        <div className="flex flex-col items-center">
          <Loader2 className="animate-spin w-8 h-8 text-primary mb-4" />
          <p className="text-gray-500">Verifying your email...</p>
        </div>
      ) : isSuccess ? (
        <div className="text-center">
          <h1 className="text-2xl font-semibold mb-4">
            Email Verified Successfully!
          </h1>
          <p className="text-gray-500 mb-6">
            Your email has been successfully verified. You can now log in to
            your account.
          </p>
          <Button onClick={() => router.push("/login")} className="w-full">
            Go to Login
          </Button>
        </div>
      ) : (
        <div className="text-center">
          <h1 className="text-2xl font-semibold mb-4">Verification Failed</h1>
          <p className="text-gray-500 mb-6">
            {globalError || "Something went wrong."}
          </p>
          <Button
            onClick={handleRequestNewLink}
            className="w-full mb-2"
            disabled={isLoadingNewLink}
          >
            {isLoadingNewLink ? (
              <span className="flex items-center gap-1">
                <Loader2 className="animate-spin w-4 h-4" />
                Requesting...
              </span>
            ) : (
              "Request New Link"
            )}
          </Button>
          <Button
            onClick={() => router.push("/login")}
            variant="secondary"
            className="w-full"
          >
            Go to Login
          </Button>
        </div>
      )}
    </div>
  );
}
