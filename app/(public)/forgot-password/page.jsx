"use client";

import Image from "next/image";
import Button from "@/components/Button";
import FormFields from "@/components/FormFields";

export default function ForgotPasswordPage() {
  return (
    <div className="flex flex-col h-[600px] items-center justify-center">
      {/* Logo */}
      <div className="mb-10">
        <Image src="/assets/logo.svg" alt="DAO logo" width={100} height={40} />
      </div>

      {/* Card */}
      <div className="w-full text-[#000000] max-w-md border border-[#CACACA] rounded-[10px] px-6 py-12">
        <h2 className="text-center text-base font-semibold text-black mb-2">
          Password assistance
        </h2>
        <p className="text-center text-sm mb-6">
          Enter the email address associated with your
          Dee‑Wise Aso‑Oke account.
        </p>

        <form className="space-y-6">
          <FormFields
            name="identifier"
            type="text"
            label=""
            placeholder="Email Address"
          />

          <div className="text-center">
            <Button variant="primary" className="!w-full">
              Continue
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
