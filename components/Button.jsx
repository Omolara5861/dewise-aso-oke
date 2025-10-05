// Button.jsx

"use client";

import clsx from "clsx";

export default function Button({
  children,
  onClick,
  disabled = false,
  variant = "primary", // 'primary', 'secondary', 'outlined', 'gray', 'brand'
  shape = "pill", // 'pill' or 'rounded'
  className = "",
  icon = null,
}) {
  const baseStyles =
    "text-base font-medium text-center transition-opacity w-full sm:w-auto inline-flex items-center justify-center";

  const radius =
    shape === "pill"
      ? "rounded-[35px]"
      : shape === "rounded"
      ? "rounded-[15px]"
      : "rounded-[5px]";

  const variants = {
    primary:
      "h-[54px] px-5 py-[15px] bg-[#CC5500] text-white shadow-inner shadow-[inset_0_0_30px_rgba(0,0,0,0.05)] shadow-[0_1px_10px_rgba(0,0,0,0.15)]",
    secondary: "h-[54px] px-5 py-[15px] bg-[#E7E7E7] text-[#000921]",
    outlined:
      "h-[54px] px-5 py-[15px] border border-[#000921] bg-transparent text-[#000921]",
    gray: "h-[54px] px-5 py-[15px] bg-[#E7E7E7] text-[#000921]",
    brand:
      "h-[58px] px-6 border border-[#D5D5D5] justify-start !text-left bg-white text-[#000921] text-[16px] font-normal",
  };

  const disabledStyles = disabled
    ? "opacity-50 cursor-not-allowed"
    : "hover:opacity-90 active:opacity-100";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        baseStyles,
        radius,
        variants[variant],
        disabledStyles,
        className
      )}
    >
      {icon && <span className="mr-3">{icon}</span>}
      {children}
    </button>
  );
}
