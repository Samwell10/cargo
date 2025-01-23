// SignupPage.tsx
"use client";

import BankAccount from "@/components/local/auth-payment/BankAccount";
import Card from "@/components/local/auth-payment/Card";
import PaymentGateway from "@/components/local/auth-payment/PaymentGateway";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ConnectPayment() {
  return (
    <div className="w-full">
      <h1 className="text-xl lg:text-[40px] font-medium mb-4 font-satoshi">
        Connect Payment{" "}
      </h1>
      <p className="text-sm text-gray-500 mb-6">
        Choose a payment method to connect{" "}
      </p>

      <div className="">
        <Tabs defaultValue="bank" className="">
          <TabsList className="">
            <TabsTrigger value="bank">Bank Account</TabsTrigger>
            <TabsTrigger value="card">Credit/Debit Card</TabsTrigger>
            <TabsTrigger value="gateway">Payment Gateways</TabsTrigger>
          </TabsList>
          <TabsContent value="bank">
            <BankAccount />
          </TabsContent>
          <TabsContent value="card">
            <Card />
          </TabsContent>
          <TabsContent value="gateway">
            <PaymentGateway />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
