"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Menu as MenuIcon, X as XIcon } from "lucide-react";
import Image from "next/image";
import MobileSidebar from "./MobileSidebar";

const categories = [
  "Ready‑To‑Wear",
  "Occasion‑based Styles",
  "Accessories",
  "Aso‑Oke Fabrics",
];

export default function Header({ user, cartCount = 0 }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown if clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="w-full bg-white sticky top-0 z-50 shadow-sm">
      {/* Top Bar */}
      <div className="hidden sm:flex justify-between items-center px-4 py-3 bg-[#000921] text-white text-sm">
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <Image
              src="/assets/email.svg"
              alt="email icon"
              width={24}
              height={24}
            />
            <a href="mailto:doa@gmail.com">DOA@gmail.com</a>
          </div>
          <div className="flex items-center gap-2">
            <Image
              src="/assets/support.svg"
              alt="support icon"
              width={24}
              height={24}
            />
            <Link href="/support">Supports</Link>
          </div>
          <div className="flex items-center gap-2">
            <Image
              src="/assets/scissors.svg"
              alt="scissors icon"
              width={24}
              height={24}
            />
            <Link href="/tailor">Need Tailor?</Link>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span>Follow us:</span>
          <Image src="/assets/instagram.svg" alt="IG" width={24} height={24} />
          <Image src="/assets/twitter.svg" alt="TW" width={24} height={24} />
          <Image src="/assets/linkedin.svg" alt="LN" width={24} height={24} />
          <Image src="/assets/facebook.svg" alt="FB" width={24} height={24} />
        </div>
      </div>

      {/* Main Nav */}
      <div className="flex items-center justify-between px-4 py-3 sm:py-4">
        {/* Logo & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            className="sm:hidden p-2 text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
          </button>
          <Link href="/">
            <Image
              src="/assets/logo.svg"
              alt="DAO Logo"
              width={109}
              height={58}
            />
          </Link>
        </div>

        {/* Category button + search */}
        <div className="hidden sm:flex items-center flex-1 justify-center gap-4">
          {/* Category dropdown trigger */}
          <div className="relative" ref={dropdownRef}>
            <button
              className="w-[172px] h-[58px] rounded-[10px] border border-[#A4ABB0] bg-transparent px-4 flex items-center justify-between"
              onClick={() => setDropdownOpen((prev) => !prev)}
            >
              All Categories
            </button>
            {/* Dropdown menu */}
            {dropdownOpen && (
              <div className="absolute mt-2 bg-white border border-gray-200 shadow-lg rounded-lg w-56">
                {categories.map((cat, idx) => (
                  <div
                    key={idx}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                  >
                    {cat}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Search input */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search for anything..."
              className="w-[541px] h-[58px] bg-[#F9F9F9] border border-[#A4ABB0] rounded-[10px] px-4 py-3 focus:outline-none"
            />
            <button className="absolute right-0 top-0 bottom-0 w-14 h-full bg-[#CC5500] rounded-r-[10px] flex items-center justify-center">
              <Image
                src="/assets/search.svg"
                alt="search"
                width={24}
                height={24}
              />
            </button>
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-4">
          <Link
            href="/about"
            className="hidden sm:inline text-sm text-gray-700 hover:text-black"
          >
            About Us
          </Link>
          <div className="flex items-center gap-1">
            <Image src="/assets/user.svg" alt="user" width={24} height={24} />
            {user ? (
              <div className="hidden sm:flex flex-col text-xs text-gray-800">
                <span>Welcome, {user.name}</span>
                <Link href="/account">Account & Orders</Link>
              </div>
            ) : (
              <Link href="/login" className="text-sm hidden sm:inline">
                Sign in / Register
              </Link>
            )}
          </div>
          <Link href="/cart" className="relative flex items-center gap-2">
            <Image src="/assets/cart.svg" alt="cart" width={24} height={24} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
                {cartCount}
              </span>
            )}
            <span className="hidden sm:inline">Cart</span>
          </Link>
        </div>
      </div>

      {/* Mobile Sidebar Drawer */}
      <MobileSidebar
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </header>
  );
}