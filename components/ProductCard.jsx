"use client";

import Image from "next/image";

export default function ProductCard({ name, price, image }) {
  return (
    <div className="w-full h-[280px] bg-white rounded-[10px] text-black shadow-sm p-3 flex flex-col justify-between">
      {/* Image & Cart Icon */}
      <div className="relative rounded-xl h-[180px] flex items-center justify-center">
        <Image src={image} alt={name} fill />
        <button className="absolute top-2 right-2 w-[32px] h-[32px] bg-white rounded-full flex items-center justify-center shadow-md">
          <Image
            src="/assets/cart.svg"
            alt="cart icon"
            width={16}
            height={15}
          />
        </button>
      </div>

      {/* Name & Price */}
      <div className="mt-3 px-1">
        <h3 className="text-[16px] font-normal tracking-[0.1px]">{name}</h3>
        <p className="text-[16px] font-semibold tracking-[0.15px]">${price}</p>
      </div>
    </div>
  );
}
