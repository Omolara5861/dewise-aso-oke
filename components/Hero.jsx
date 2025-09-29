"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const slides = [
  {
    id: 1,
    title: "PREMIUM ASO-OKE FOR KIDS",
    subtitle: "Under $100",
    backgroundImage: "/assets/slide1.jpg",
  },
  {
    id: 2,
    title: "PREMIUM ASO-OKE FOR LADY",
    subtitle: "Under $150",
    backgroundImage: "/assets/slide2.jpg",
  },
  {
    id: 3,
    title: "PREMIUM ASO-OKE FOR MEN",
    subtitle: "Under $150",
    backgroundImage: "/assets/slide3.jpg",
  },
  {
    id: 4,
    title: "PREMIUM ASO-OKE FOR FAMILY",
    subtitle: "Under $150",
    backgroundImage: "/assets/slide4.jpg",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const timeoutRef = useRef(null);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => resetTimeout();
  }, [current]);

  const prevSlide = () => {
    resetTimeout();
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    resetTimeout();
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const currentSlide = slides[current];

  return (
    <div className="relative w-full h-[588px] overflow-hidden">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Background image with overlay */}
          <div
            className="w-full h-full bg-contain bg-center relative"
            style={{
              backgroundImage: `url(${currentSlide.backgroundImage})`
            }}
          >
            {/* Text overlay */}
            <div className="w-full h-full flex flex-col justify-center items-center text-center px-4 z-10 text-white">
              <h1
                className="w-[580px] lg:text-[54px] text-xl"
              >
                {currentSlide.title}
              </h1>
              <p
                className="mt-2 lg:text-xl text-lg"
              >
                {currentSlide.subtitle}
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 z-30"
      >
        <Image
          src="/assets/angle-left.svg"
          alt="Previous"
          width={24}
          height={24}
        />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 z-30"
      >
        <Image
          src="/assets/angle-right.svg"
          alt="Next"
          width={24}
          height={24}
        />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-30">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full ${
              idx === current ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
