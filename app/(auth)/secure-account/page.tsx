// SignupPage.tsx
"use client";

import { Button } from "@/components/ui/button";

export default function SecureAccount() {
  return (
    <div className=" w-full">
      <h1 className="text-xl lg:text-[40px] font-medium mb-4 font-satoshi">
        Keep Your Account Secure{" "}
      </h1>
      <p className="text-sm text-gray-500 mb-6">
        Enhance your account security with two-factor authentication{" "}
      </p>

      <div className="grid gap-4 mt-10">
        <Button variant="secondary" className="rounded-[12px] w-full">
          Authenticator App
        </Button>
        <Button variant="secondary" className="rounded-[12px] w-full">
          Bacodes
        </Button>
        <Button variant="secondary" className="rounded-[12px] w-full">
          Mobile number{" "}
        </Button>
      </div>
    </div>
  );
}
