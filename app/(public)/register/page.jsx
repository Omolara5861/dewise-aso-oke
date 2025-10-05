"use client";

import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import FormFields from "@/components/FormFields";

export default function RegisterPage() {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* Left side image */}
      <div className="hidden md:block bg-[#002366] relative">
        <Image
          src="/assets/auth_couple.png"
          alt="Aso-Oke Couple"
          layout="fill"
          objectFit="contain"
          className="p-12"
        />
      </div>

      {/* Right side form */}
      <div className="flex flex-col justify-center px-8 md:px-20">
        <div className="flex justify-center mb-8">
          <Image src="/assets/logo.svg" alt="Logo" width={100} height={50} />
        </div>

        <h2 className="text-center text-2xl font-semibold mb-6">
          Register an Account
        </h2>

        <form className="space-y-6">
          <FormFields
            name="fullName"
            type="text"
            placeholder="First and Last Name"
          />

          <div className="w-full flex gap-6">
            <FormFields
            size="!w-1/5"
              name="countryCode"
              type="select"
              options={[{ label: "CA +1", value: "+1" }]}
            />
            <FormFields
            size="!w-[78%]" name="mobile" type="text" placeholder="Mobile number" />
          </div>

          <FormFields name="email" type="email" placeholder="Email Address" />
          <FormFields name="password" type="password" placeholder="Password" />
          <small className="text-sm text-[#353333]">
            Password must be at least 6 characters
          </small>

          <FormFields
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
          />

          <div className="flex items-start gap-2 text-black mt-3">
            <FormFields name="agree" type="checkbox" />
            <p>
              By creating an account, you agree to Dee‑Wise Aso‑Oke’s{" "}
              <Link href="#" className="text-[#CC5500] underline">
                Conditions of Use & Sale
              </Link>
              . Please see our{" "}
              <Link href="#" className="text-[#CC5500] underline">
                Privacy Notice
              </Link>
              , and our{" "}
              <Link href="#" className="text-[#CC5500] underline">
                Cookie Notice
              </Link>
              .
            </p>
          </div>

          <Button variant="primary" className="!w-full">
            Continue
          </Button>
        </form>

        <div className="text-center mt-6 text-sm">
          Already have an account?{" "}
          <Link href="/login" className="text-[#CC5500]">
            Sign in
          </Link>
        </div>

        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-300" />
          <span className="mx-4 text-sm text-gray-500">Or</span>
          <div className="flex-grow border-t border-gray-300" />
        </div>

        <div className="space-y-6">
          <Button
            variant="brand"
            shape=""
            icon={
              <Image
                src="/assets/apple.svg"
                alt="Apple"
                width={24}
                height={24}
              />
            }
            className="lg:!w-[48%] mr-4"
          >
            Apple
          </Button>

          <Button
            variant="brand"
            shape=""
            icon={
              <Image
                src="/assets/google.svg"
                alt="Google"
                width={24}
                height={24}
              />
            }
            className="lg:!w-[48%]"
          >
            Google
          </Button>

          <Button
            variant="brand"
            shape=""
            icon={
              <Image
                src="/assets/facebook.svg"
                alt="Facebook"
                width={24}
                height={24}
              />
            }
            className="!w-full"
          >
            Facebook
          </Button>
        </div>
      </div>
    </div>
  );
}
