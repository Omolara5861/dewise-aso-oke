"use client";

import Button from "@/components/Button";
import FormFields from "@/components/FormFields";
import Image from "next/image";

export default function SupportPage() {
  return (
    <div className="w-full bg-white text-[#000921] space-y-16 pb-16">
      {/* Section 1: Hero / Banner */}
      <section className="container m-auto pt-[93px] pb-[43px] ">
        {" "}
        <div className="relative w-full bg-[#002366] lg:h-[371px] h-[400px] rounded-[30px] px-6 py-16 md:py-24 flex flex-col md:flex-row items-center justify-between">
          {" "}
          {/* Text */}{" "}
          <h1 className="text-[#FFFAE6] font-semibold text-2xl lg:text-[48px] tracking-[0.13px] text-left mb-8 md:mb-0 md:max-w-[40%]">
            {" "}
            Supports{" "}
          </h1>{" "}
          {/* Image */}{" "}
          <div className="absolute left-1/2 transform -translate-x-1/2 lg:-top-20 top-28">
            {" "}
            <img src="/assets/contact.png" alt="Support Illustration" />{" "}
          </div>{" "}
        </div>{" "}
      </section>
      {/* Section 2: Info Boxes */}
      <section className="bg-[#F0F0F0] py-16 sm:py-[107px] px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 sm:gap-[92px]">
          {/* Address Card */}
          <div className="bg-white shadow-[0px_10px_25px_0px_#00003314] rounded-[20px] p-6 flex-1">
            <h3 className="text-[#000033] text-xl sm:text-[24px] text-center font-semibold mb-6 sm:mb-8">
              Head Office Address
            </h3>
            <div className="flex items-start gap-3 text-base sm:text-[20px] text-black leading-[26px]">
              <Image
                src="/assets/location.svg"
                alt="map icon"
                width={24}
                height={24}
              />
              <p>London, London, Greater United Kingdom England,</p>
            </div>
          </div>

          {/* Contact Info Card */}
          <div className="bg-white shadow-[0px_10px_25px_0px_#00003314] rounded-[20px] p-6 flex-1">
            <h3 className="text-[#000033] text-xl sm:text-[24px] text-center font-semibold mb-6 sm:mb-8">
              Contact Information
            </h3>
            <div className="flex flex-col gap-3 sm:gap-2 text-base sm:text-[20px] text-black leading-[26px]">
              <div className="flex items-start gap-3">
                <Image
                  src="/assets/email2.svg"
                  alt="email icon"
                  width={24}
                  height={24}
                />
                <p>DAO@gmail.com</p>
              </div>
              <div className="flex items-start gap-3">
                <Image
                  src="/assets/call.svg"
                  alt="phone icon"
                  width={24}
                  height={24}
                />
                <p>+419-6378-6373-73</p>
              </div>
              <div className="flex items-start gap-3">
                <Image
                  src="/assets/call.svg"
                  alt="phone icon"
                  width={24}
                  height={24}
                />
                <p>+234-3586-6856-75</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Contact Form */}
      <section className="py-16 px-4">
        <div className="max-w-xl mx-auto text-center">
          <h3 className="text-[24px] font-medium text-black mb-10">
            Reach Out to Us
          </h3>

          <form className="space-y-6">
            <FormFields name="name" type="text" placeholder="Name" />
            <FormFields name="email" type="email" placeholder="Email Address" />
            <FormFields name="phone" type="text" placeholder="Phone Number" />
            <FormFields name="subject" type="text" placeholder="Subject" />
            <FormFields
              name="message"
              type="textarea"
              placeholder="Type in your mesage"
            />

            <div className="text-center mt-6">
              <Button variant="primary" className="px-8 py-3 !w-full">
                Send Message
              </Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
