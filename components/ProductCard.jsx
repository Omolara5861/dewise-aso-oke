"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductCard({ name, price, image }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="w-full h-[320px] bg-white rounded-[10px] text-black shadow-sm p-3 flex flex-col justify-between relative overflow-hidden group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative rounded-xl h-[200px] flex items-center justify-center overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />

      </div>

      {/* Name & Price */}
      <div className="mt-3 mb-2 px-1">
        <h3 className="text-[16px] font-medium tracking-[0.1px]">{name}</h3>
        <p className="text-[16px] font-semibold tracking-[0.15px]">${price}</p>
      </div>
        {/* Hover Button */}
        {hovered && (
          <button className=" bg-[#EE8C03] text-white text-sm font-semibold h-[48px] px-5 py-2 rounded-full shadow-md hover:bg-[#e0870b] transition-all duration-300">
            Add to Cart
          </button>
        )}
    </div>
  );
}