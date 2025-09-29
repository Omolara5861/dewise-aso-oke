"use client";

import React, { useState } from "react";
import { Eye, EyeOff, AlertCircle, ChevronDown, Check } from "lucide-react";
import clsx from "clsx";

const passwordPattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;

export default function FormFields({
  label = "",
  type = "text", // text, email, password, number, textarea, select, checkbox
  name,
  value,
  onChange,
  onBlur,
  error = "",
  touched = false,
  disabled = false,
  placeholder = "",
  required = false,
  options = [], // for select
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const isTextarea = type === "textarea";
  const isSelect = type === "select";
  const isCheckbox = type === "checkbox";

  const hasError = !!error && touched;
  const inputType = isPassword && showPassword ? "text" : type;

  const inputBase =
    "w-full h-[54px] px-4 rounded-[5px] bg-[#E5E5E5] transition-all duration-200 ease-out outline-none text-sm text-black placeholder:text-gray-500";

  const borderStyle = clsx({
    border: false,
    "hover:border-[#D4AF37]": !hasError && !disabled && !isCheckbox,
    "focus:border-2 focus:border-[#D4AF37]":
      !hasError && !disabled && !isCheckbox,
    "border-[#DA3A3A]": hasError && !isCheckbox,
    "bg-[#99999933] cursor-not-allowed text-gray-400": disabled && !isCheckbox,
  });

  const sharedProps = {
    name,
    id: name,
    onChange,
    onBlur,
    value,
    disabled,
    placeholder,
    className: clsx(inputBase, borderStyle, {
      "pr-10": isPassword || isSelect,
      "resize-none": isTextarea,
    }),
  };

  return (
    <div className="w-full space-y-1">
      {!isCheckbox && label && (
        <label htmlFor={name} className="block text-sm text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Input field types */}
      <div className="relative">
        {isTextarea ? (
          <textarea rows={4} {...sharedProps} />
        ) : isSelect ? (
          <div className="relative">
            <select {...sharedProps}>
              <option value="">Select...</option>
              {options.map((opt, i) => (
                <option key={i} value={opt.value || opt}>
                  {opt.label || opt}
                </option>
              ))}
            </select>
            <ChevronDown
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none"
            />
          </div>
        ) : isCheckbox ? (
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <div
              className={clsx(
                "w-[18px] h-[18px] flex items-center justify-center rounded-[4px] border border-[#AFAFAF] transition-colors duration-200",
                value && "bg-[#002366] text-white"
              )}
            >
              {value && <Check size={14} strokeWidth={3} />}
            </div>
            <input
              type="checkbox"
              name={name}
              id={name}
              checked={value}
              onChange={(e) =>
                onChange({ target: { name, value: e.target.checked } })
              }
              disabled={disabled}
              className="hidden"
            />
            {label && (
              <span className={clsx("text-sm", disabled && "text-gray-400")}>
                {label}
              </span>
            )}
          </label>
        ) : (
          <>
            <input type={inputType} {...sharedProps} />
            {isPassword && (
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            )}
          </>
        )}
      </div>

      {/* Error Message */}
      {hasError && (
        <div className="flex items-start gap-2 text-sm text-[#DA3A3A] mt-1">
          <AlertCircle size={16} className="mt-[2px]" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}