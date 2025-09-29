"use client";

import Button from "@/components/Button";
import Image from "next/image";

export default function About() {
  return (
    <>
      {/* About Us Section */}
      <section className="bg-[#1D3E66] pb-[120px] px-4 lg:pl-[144px]">
        <div className="bg-white pt-[114px] flex flex-col lg:flex-row gap-[60px] container mx-auto">
          {/* Image */}
          <div className="flex justify-center lg:justify-start">
            <Image
              src="/assets/about.png"
              alt="About Us"
              width={560}
              height={694}
              className="w-full max-w-[560px] h-auto"
            />
          </div>

          {/* Text */}
          <div className="w-full lg:w-1/2 px-2">
            <div className="mb-4">
              <h2 className="text-[28px] sm:text-[32px] font-semibold text-[#002366]">
                About Us
              </h2>
              <div className="h-[5px] w-[78px] bg-[#CC5500] mt-1" />
            </div>

            <h3 className="text-[#01266C] text-[20px] sm:text-[24px] leading-8 font-semibold">
              Honoring Tradition, Empowering the Future.
            </h3>

            <p className="mt-6 text-[18px] sm:text-[20px] leading-8 font-normal text-[#002366]">
              At Dee-Wise Aso-Oke, we’re not just selling fabric, we’re weaving
              a legacy. Rooted in the timeless craftsmanship of the Yoruba
              people, our brand is reimagining Aso-Oke for a new era. What once
              lived only in local ceremonies and markets is now being celebrated
              on runways, in wardrobes, and across cultures around the world.
              <br />
              We exist to transform a traditional, locally based fabric business
              into a modern, tech-enabled, and globally competitive fashion
              brand. Our journey is one of cultural pride, innovation, and
              impact.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="bg-white py-20 px-4">
        <div className="container mx-auto flex flex-col lg:flex-row items-center gap-[60px]">
          {/* Left Images */}
          <div className="flex justify-center">
            <Image
              src="/assets/story.png"
              alt="About Us"
              width={599}
              height={561}
              className="w-full max-w-[599px] h-auto"
            />
          </div>

          {/* Right Text */}
          <div className="w-full lg:w-1/2 px-2">
            <div className="mb-4">
              <h2 className="text-[28px] sm:text-[32px] font-semibold text-[#002366]">
                Our Story
              </h2>
              <div className="h-[5px] w-[78px] bg-[#CC5500] mt-1" />
            </div>

            <h3 className="text-[#01266C] text-[20px] sm:text-[24px] font-semibold leading-8">
              Our Beginning to this Moment
            </h3>

            <p className="mt-6 text-[18px] sm:text-[20px] leading-8 text-[#002366]">
              Founded with deep respect for the artistry of Aso-Oke weaving,
              Dee-Wise began as a small, community-driven initiative in Nigeria.
              As the world grew more connected, we saw an opportunity and a
              responsibility to bring this remarkable fabric to a global
              audience.
              <br />
              Through investment in technology, sustainable practices, and
              digital tools, we’ve evolved into a fashion-forward brand that
              still honors its roots. Every fabric you see here was designed,
              dyed, and woven by hand then digitized, curated, and shipped with
              care.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="bg-[#F0F0FC] pt-[88px] pb-[106px] relative px-4">
        <div className="container mx-auto grid md:grid-cols-2 gap-[45px]">
          {/* Left Card */}
          <div className="bg-gradient-to-b from-white/50 to-[#99999929] border border-[#D5D5D5] rounded-[20px] shadow-[0px_10px_25px_0px_#00003314] p-8">
            <h3 className="text-[#002366] text-center text-[20px] sm:text-[24px] font-semibold leading-8 mb-4">
              Our Vision
            </h3>
            <p className="text-[#000033] text-[18px] sm:text-[20px] leading-[32px]">
              To become the global leader in culturally rich, sustainable
              African fabrics setting a new standard for excellence,
              accessibility, and authenticity.
            </p>
          </div>

          {/* Right Card */}
          <div className="bg-gradient-to-b from-white/50 to-[#99999929] border border-[#D5D5D5] rounded-[20px] shadow-[0px_10px_25px_0px_#00003314] p-8">
            <h3 className="text-[#002366] text-center text-[20px] sm:text-[24px] font-semibold leading-8 mb-4">
              Our Mission
            </h3>
            <ul className="list-disc pl-5 text-[#000033] text-[18px] sm:text-[20px] leading-[32px] space-y-1">
              <li>
                <span className="font-medium">Preserve</span> the cultural
                heritage of Aso-Oke
              </li>
              <li>
                <span className="font-medium">Modernize</span> operations
                through digital platforms and efficient supply chains.
              </li>
              <li>
                <span className="font-medium">Expand</span> global access to
                high-quality, ethically sourced African textiles.
              </li>
              <li>
                <span className="font-medium">Empower</span> the next generation
                of creatives, tailors, and fashion entrepreneurs.
              </li>
            </ul>
          </div>

          {/* Decorative Arrows */}
          <Image
            src="/assets/arrow1.svg"
            alt="Arr"
            width={91}
            height={49}
            className="absolute bottom-2 left-2 w-[60px] sm:w-[91px] h-auto"
          />
          <Image
            src="/assets/arrow.svg"
            alt="Arr"
            width={210}
            height={93}
            className="absolute bottom-2 right-2 w-[120px] sm:w-[210px] h-auto"
          />
        </div>
      </section>

      {/* What We Stand For Section */}
      <section className="bg-white pt-20 px-4">
        <div className="container mx-auto grid md:grid-cols-2 gap-8 items-center relative">
          {/* Left Content */}
          <div>
            {/* Title */}
            <h2 className="text-[#002366] text-[24px] sm:text-[32px] font-semibold mb-2">
              What <span className="text-[#002366]">We Stand For</span>
            </h2>
            <div className="h-[5px] w-[78px] bg-[#CC5500] mt-1" />

            {/* Values */}
            <ul className="space-y-5 mt-10">
              {[
                {
                  title: "Sustainability",
                  text: "We source responsibly, reduce waste, and promote long-term community development.",
                },
                {
                  title: "Tech-Driven Access",
                  text: "We leverage digital tools to simplify buying, customizing, and collaborating with us.",
                },
                {
                  title: "Global Reach",
                  text: "We believe African textiles belong everywhere from streetwear in Paris to bridal couture in Johannesburg.",
                },
                {
                  title: "Artisan Empowerment",
                  text: "Our success is tied to the hands that weave each thread. We train, support, and celebrate our makers.",
                },
              ].map(({ title, text }, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-[#002366]"
                >
                  <Image
                    src="/assets/tick.svg"
                    alt="tick checked icon"
                    width={24}
                    height={24}
                    className="min-w-[24px]"
                  />
                  <p className="text-[18px] sm:text-[20px] leading-[32px]">
                    <span className="font-semibold">{title}</span> – {text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Image */}
          <div className="flex justify-center lg:justify-end">
            <Image
              src="/assets/stand.png"
              alt="model"
              width={598}
              height={740}
              className="w-full max-w-[598px] h-auto"
            />
          </div>
        </div>
      </section>

      {/* What Matters Section */}
      <section className="bg-white px-4">
        <div className="bg-[#DDE8FF] container mx-auto grid md:grid-cols-2 gap-5 py-[50px] items-center rounded-lg">
          {/* Left: Image */}
          <div className="flex justify-center">
            <Image
              src="/assets/matters.png"
              alt="tick checked icon"
              width={457}
              height={366}
              className="w-full max-w-[457px] h-auto"
            />
          </div>

          {/* Right: Text */}
          <div className="w-full lg:w-[400px] px-2">
            <h2 className="text-[#002366] text-[24px] sm:text-[32px] font-semibold mb-2">
              What Matters
            </h2>
            <div className="w-[78px] h-[5px] bg-[#CC5500] mb-4" />
            <p className="text-[#000921] text-[18px] sm:text-[20px] leading-[32px]">
              In a world of fast fashion and cultural erosion, Dee-Wise Aso-Oke
              is a bridge linking the past to the present, the local to the
              global, the handmade to the high-tech. We’re not just evolving a
              business; we’re building a movement.
            </p>
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section
        className="bg-cover bg-no-repeat lg:bg-center min-h-[600px] sm:min-h-[823px] flex items-center justify-start px-4"
        style={{ backgroundImage: "url('/assets/journey_bg.jpg')" }}
      >
        <div className="container m-auto">
          <div className="max-w-[353px]">
            <h2 className="text-[#002366] font-semibold text-[24px] sm:text-[32px] mb-1">
              Join Us On The Journey
            </h2>
            <div className="w-[78px] h-[5px] bg-[#CC5500] mb-4" />
            <p className="text-[#000921] text-[18px] sm:text-[20px] leading-[32px] mb-6">
              Whether you're a designer looking for authentic materials, a
              fashion enthusiast in search of meaning, or a proud culture bearer
              we invite you to walk this journey with us.
            </p>
            <Button variant="primary">Explore Our Collections</Button>
          </div>
        </div>
      </section>
    </>
  );
}
