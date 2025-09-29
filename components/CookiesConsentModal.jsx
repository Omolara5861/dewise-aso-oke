"use client";

import { useEffect, useState } from "react";
import { X, Plus } from "lucide-react";
import Button from "./Button";
import Image from "next/image";

const COOKIE_KEY = "cookie-preference";

const defaultPreferences = {
  essential: true,
  analytics: false,
  functional: false,
  marketing: false,
  advertising: false,
};

const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [customizeMode, setCustomizeMode] = useState(false);
  const [preferences, setPreferences] = useState(defaultPreferences);

  useEffect(() => {
    const savedPrefs = localStorage.getItem(COOKIE_KEY);
    if (!savedPrefs) {
      setShowBanner(true);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem(
      COOKIE_KEY,
      JSON.stringify({
        ...defaultPreferences,
        analytics: true,
        functional: true,
        marketing: true,
        advertising: true,
      })
    );
    setShowBanner(false);
  };

  const handleRejectAll = () => {
    localStorage.setItem(COOKIE_KEY, JSON.stringify(defaultPreferences));
    setShowBanner(false);
  };

  const handleConfirm = () => {
    localStorage.setItem(COOKIE_KEY, JSON.stringify(preferences));
    setShowBanner(false);
  };

  const togglePref = (key) => {
    if (key === "essential") return;
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 left-0 w-[80%] bg-white shadow-md z-50 p-12">
      <div className="relative">
        <button
          onClick={() => setShowBanner(false)}
          className="absolute -top-6 right-4 text-gray-700"
        >
          <X size={20} />
        </button>

        {!customizeMode ? (
          <>
            <h2 className="text-center text-xl font-semibold mb-4">
              Cookies Notice
            </h2>
            <p className="text-sm text-[#000000C4] mb-6">
              We use cookies and similar tools that are necessary to enable you
              make purchases, to enhance your shopping experiences and to
              provide our services, as detailed in our Cookie notice. We also
              use these cookies to understand how customers use our services
              (for example, by measuring site visits) so we can make
              improvements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                className="lg:w-[270px]"
                variant="primary"
                onClick={handleAcceptAll}
              >
                Accept All
              </Button>
              <Button
                className="lg:w-[270px]"
                variant="outlined"
                onClick={handleRejectAll}
              >
                Reject All
              </Button>
              <Button
                className="lg:w-[270px]"
                variant="gray"
                onClick={() => setCustomizeMode(true)}
              >
                Customize
              </Button>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-center text-xl font-semibold mb-4">
              Select your cookie preferences
            </h2>
            <p className="text-sm text-[#000000C4] mb-6">
              Like most websites, Dee-Wise Aso-Oke website uses cookies and
              other equivqlent technologies to collect information. Cookies are
              small data files which are placed on your computer or other
              devices (such as smart phones or tablets) as you browse this
              website. they are used to ‘remember’ when your computer or device
              accesses our websites. Cookies are essential for the effective
              operation of our website and to help you shop with us online. They
              are also used to tailor the products and services offered and
              advertised to you, both on our website and elsewhere.
            </p>

            <div className=" border-y border-[#ECECEC]">
              {Object.keys(preferences).map((key) => (
                <div
                  key={key}
                  className="flex items-center border-y border-[#ECECEC] justify-between px-6 h-[72px]"
                >
                  <div className="flex items-center gap-2 capitalize text-base">
                    <Image
                      src="/assets/plus.svg"
                      alt="cart icon"
                      width={18.4}
                      height={18.4}
                    />
                    {key.replace("-", " ")}
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={preferences[key]}
                      disabled={key === "essential"}
                      onChange={() => togglePref(key)}
                    />
                    <div
                      className={`w-10 h-[25px] rounded-full transition-colors duration-300 ${
                        preferences[key] ? "bg-[#0D4ECA]" : "bg-[#6B6969]"
                      }`}
                    >
                      <div
                        className={`absolute w-4 h-4 rounded-full bg-white top-[5px] transition-transform duration-300 ${
                          preferences[key] ? "translate-x-6" : "translate-x-1"
                        }`}
                      ></div>
                    </div>
                  </label>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center">
              <Button
                className="lg:w-[270px]"
                variant="primary"
                onClick={handleAcceptAll}
              >
                Accept All
              </Button>
              <Button
                className="lg:w-[270px]"
                variant="outlined"
                onClick={handleRejectAll}
              >
                Reject All
              </Button>
              <Button
                className="lg:w-[270px]"
                variant="gray"
                onClick={handleConfirm}
              >
                Confirm My Choices
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CookieConsent;
