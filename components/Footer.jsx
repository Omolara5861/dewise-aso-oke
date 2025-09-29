'use client';

import Button from '@/components/Button'; // adjust path as needed
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#333333] text-white text-sm">
      {/* Payment Methods */}
      <div className="bg-white text-center py-8 ">
        <h2 className=" text-[#1B1818] lg:text-[30px] text-lg font-normal mb-2">
          PAYMENT METHODS & DELIVERY PARTNERS
        </h2>
        <div className="flex flex-wrap justify-center items-center gap-6 max-w-5xl mx-auto">
          <Image
            src="/assets/master_card.png"
            alt="TW"
            width={125}
            height={101}
          />
          <Image src="/assets/visa.png" alt="LN" width={143} height={59} />
          <Image src="/assets/paypal.png" alt="FB" width={151} height={151} />
          <Image src="/assets/dhl.png" alt="FB" width={152} height={152} />
          <Image src="/assets/ups.png" alt="FB" width={114} height={114} />
          <Image src="/assets/fedex.png" alt="FB" width={153} height={152} />
        </div>
      </div>

      {/* Footer Links */}
      <div className="py-10 px-6 sm:px-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Socials */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Join Us</h3>
          <div className="flex gap-3">
            <Image
              src="/assets/instagram.svg"
              alt="IG"
              width={30}
              height={30}
            />
            <Image src="/assets/twitter.svg" alt="TW" width={30} height={30} />
            <Image src="/assets/linkedin.svg" alt="LN" width={30} height={30} />
            <Image src="/assets/facebook.svg" alt="FB" width={30} height={30} />
            <Image src="/assets/whatsapp.svg" alt="FB" width={30} height={30} />
          </div>
        </div>

        {/* Help */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Need Help?</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:underline">
                Chat with us
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Help Center (FAQs)
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                FAQs
              </a>
            </li>
          </ul>
        </div>

        {/* About */}
        <div>
          <h3 className="font-semibold text-lg mb-4">About Dee-Wise Aso-Oke</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:underline">
                About us
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Terms and Condition
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Cookie Notice
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Privacy Notice
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-semibold text-lg mb-4">
            Subscribe to our Newsletter!
          </h3>
          <p className="mb-4 text-sm">
            Be the first to get exclusive offers and the latest news
          </p>
          <form className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Input your email"
              className="px-4 py-2 rounded bg-gray-100 text-black placeholder:text-gray-500 outline-none"
            />
            <Button variant="primary" shape="pill">
              Subscribe
            </Button>
          </form>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-white/20 px-6 py-4">
        <p className="text-xs">© 2025 Dee-Wise Aso-Oke</p>
        <div className="flex items-center gap-2">
          <Link href="/">
            <Image
              src="/assets/f-logo.svg"
              alt="DAO Logo"
              width={90}
              height={58}
            />
          </Link>
        </div>
      </div>
    </footer>
  );
}
