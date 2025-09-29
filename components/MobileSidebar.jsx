"use client";

import { useState, useEffect, useRef } from "react";
import {
  X,
  ChevronRight,
  ArrowLeft,
  LogOut,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const categoryData = {
  "Ready-To-Wear": [
    "Women's Collection",
    "Men's Collection",
    "Children's Wear",
    "Couple Sets / Family Matching Outfits",
  ],
  "Occassion-based Styles": [
    "Bridal Aso-Oke Sets",
    "Traditional Wedding Looks",
    "Chieftaincy Outfits",
    "Baby Naming Ceremony Outfits",
    "Festival & Cultural Event Looks",
  ],
  Accessories: [
    "Head Ties (Gele)",
    "Caps (Fila)",
    "Hand Fans (Aso-Oke Wrapped)",
    "Shoes & Bags (Aso-Oke Detail)",
    "Beaded Jewelry Set",
  ],
  "Aso-Oke Fabrics": [
    "Plain Aso-Oke",
    "Patterned Aso-Oke",
    "Metalic Thread Aso-Oke",
    "Eco-Friendly/Dyed Aso-Oke",
  ],
};

export default function MobileSidebar({ isOpen, onClose }) {
  const [activeCategory, setActiveCategory] = useState(null);
  const sidebarRef = useRef(null);

  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
        setActiveCategory(null);
      }
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Focus trap (basic)
  useEffect(() => {
    if (isOpen && sidebarRef.current) {
      sidebarRef.current.focus();
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={{ type: "tween", duration: 0.3 }}
          className="fixed inset-y-0 left-0 w-[85%] max-w-xs bg-white z-50 shadow-lg overflow-y-auto px-4 pt-6 pb-10"
          ref={sidebarRef}
          tabIndex={-1}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
           <Link href="/">
                       <Image
                         src="/assets/logo.svg"
                         alt="DAO Logo"
                         width={68}
                         height={40}
                       />
                     </Link>
            <button
              onClick={() => {
                onClose();
                setActiveCategory(null);
              }}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          {/* Submenu View */}
          {activeCategory ? (
            <>
              <button
                onClick={() => setActiveCategory(null)}
                className="flex items-center gap-2 text-sm text-[#000921] mb-4"
              >
                <ArrowLeft size={16} /> Main Menu
              </button>

              <h2 className="text-[24px] font-semibold font-lato text-black mb-4">
                {activeCategory}
              </h2>

              <ul className="space-y-4 mb-6">
                {categoryData[activeCategory].map((item, i) => (
                  <li
                    key={i}
                    className="text-[#000921] text-[12px] font-medium"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              {/* Top Menu */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-2 text-[#000921] text-[12px] font-medium">
                   <Image
                                src="/assets/support1.svg"
                                alt="support icon"
                                width={16}
                                height={16}
                              />
                  Supports
                </div>
                <div className="flex items-center gap-2 text-[#000921] text-[12px] font-medium">
                   <Image
                                src="/assets/order.svg"
                                alt="scissors icon"
                                width={16}
                                height={16}
                              />
                  Orders
                </div>
              </div>

              {/* Categories */}
              <h3 className="text-[16px] font-medium text-black mb-2">
                All Categories
              </h3>
              <ul className="space-y-4 mb-6">
                {Object.keys(categoryData).map((category, index) => (
                  <li
                    key={index}
                    className="flex items-center justify-between text-[#000921] text-[12px] font-medium cursor-pointer"
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                    <ChevronRight size={16} />
                  </li>
                ))}
              </ul>

              {/* Static Links */}
              <ul className="space-y-3 text-[#000921] text-[12px] font-medium mb-6">
                <li>Data Privacy Policy</li>
                <li>Cookies Policy</li>
                <li>Terms and Conditions</li>
              </ul>
            </>
          )}

          {/* Bottom Section */}
          <div className="mt-auto space-y-4 border-t pt-4 text-[12px] font-medium text-[#000921]">
            <div className="flex items-center gap-2">
              <Image
                           src="/assets/email1.svg"
                           alt="email icon"
                           width={16}
                           height={16}
                         />
              DAO@gmail.com
            </div>

            <div className="flex items-center gap-2">
              Follow us:
               <Image src="/assets/instagram.svg" alt="IG" width={16} height={16} />
                        <Image src="/assets/twitter.svg" alt="TW" width={16} height={16} />
                        <Image src="/assets/linkedin.svg" alt="LN" width={16} height={16} />
                        <Image src="/assets/facebook.svg" alt="FB" width={16} height={16} />
            </div>

            <button className="flex items-center gap-2 text-[#D70000] font-medium mt-4">
               <Image
                            src="/assets/logout.svg"
                            alt="logout icon"
                            width={16}
                            height={16}
                          />
              Logout
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
