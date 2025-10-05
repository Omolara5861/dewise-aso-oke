"use client";

import Image from "next/image";
import Button from "@/components/Button";
import FormFields from "@/components/FormFields";

export default function VerifyOtpPage() {
  return (
    <div className="flex flex-col h-[600px] items-center justify-center">
      {/* Logo */}
      <div className="mb-10">
        <Image src="/assets/logo.svg" alt="DAO logo" width={100} height={40} />
      </div>

      {/* Card */}
      <div className="w-full text-[#000000] max-w-md border border-[#CACACA] rounded-[10px] px-6 py-12">
        <h2 className="text-center text-base font-semibold text-black mb-2">
          Verify e-mail address
        </h2>
        <p className="text-center text-sm text-[#000000] mb-6">
          To verify your email, we’ve sent a One Time Password (OTP) to
          [email@gmail.com].
        </p>

        <form className="space-y-6">
          <FormFields
            name="otp"
            type="text"
            label=""
            placeholder="Input the OTP"
          />

          <div className="text-center">
            <Button variant="primary" className="!w-full">
              Verify
            </Button>
          </div>

          <p className="text-center text-sm text-[#000000]">
            Didn’t get a code?{" "}
            <span className="text-[#CC5500] cursor-pointer">Resend Code</span>
          </p>
        </form>
      </div>
    </div>
  );
}
