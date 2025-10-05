"use client";

import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import FormFields from "@/components/FormFields"; // assumed reusable input

export default function SignInPage() {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      {/* Left side illustration */}
      <div className="hidden md:block bg-[#002366] relative">
        <Image
          src="/assets/kid_auth.png"
          alt="Kid in Aso-Oke"
          layout="fill"
          objectFit="contain"
          className="p-12"
        />
      </div>

      {/* Right side form */}
      <div className="flex flex-col justify-center px-8 md:px-20">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <Image src="/assets/logo.svg" alt="Logo" width={100} height={50} />
        </div>

        <h2 className="text-center text-2xl font-semibold mb-6">Sign in</h2>

        <form className="space-y-8">
          <FormFields
            name="identifier"
            type="text"
                      placeholder="Mobile number or email"
          />

          <FormFields
            name="password"
            type="password"
            placeholder="Password"
          />

          <div className="text-right">
            <Link
              href="/forgot-password"
              className="font-semibold text-sm text-[#353333] underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Agreement */}
          <div className="flex items-start gap-2 text-black mt-3">
            <FormFields name="agree" type="checkbox" />
            <p>
              By signing into your account, you agree to Dee‑Wise Aso‑Oke’s{" "}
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
          Don’t have an account?{" "}
          <Link href="/register" className="text-[#CC5500]">
            Register
          </Link>
        </div>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-300" />
          <span className="mx-4 text-sm text-gray-500">Or</span>
          <div className="flex-grow border-t border-gray-300" />
        </div>

        {/* Social buttons */}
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
            className="lg:!w-[48%] mr-7"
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
