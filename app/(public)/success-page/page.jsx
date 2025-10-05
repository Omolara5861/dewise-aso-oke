"use client";

import Image from "next/image";
import Button from "@/components/Button";

export default function AccountSuccessPage() {
  return (
    <div className="flex flex-col w-[595px] m-auto h-[600px] items-center justify-center">
      {/* Heading */}
      <h1 className="text-lg font-semibold text-[#000000C4] mb-8">
        Dee-Wise Aso-Oke
      </h1>

      {/* Success Icon */}
      <div className="mb-8 relative">
        <Image
          src="/assets/success.svg" // assuming this is a GIF or animation
          alt="Success"
          width={134}
          height={134}
        />
      </div>

      {/* Message */}
      <p className="text-center text-lg text-[#000000C4] mb-10">
        Congratulations, your account has been Created successfully!
      </p>

      {/* Button */}
      <Button variant="primary" className="!w-full">
        Continue
      </Button>
    </div>
  );
}
