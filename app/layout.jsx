import { Outfit } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import CookiesConsentModal from "@/components/CookiesConsentModal";
import StoreProvider from "./StoreProvider";

const outfit = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"] });

export const metadata = {
    title: "DeWise Aso Oke. - Shop smarter",
    description: "DeWise Aso Oke. - Shop smarter",
};

export default function RootLayout({ children }) {
    return (
      <html lang="en">
        <body className={`${outfit.className} antialiased`}>
          <StoreProvider>
            <Toaster />
            {children}
            <CookiesConsentModal />
          </StoreProvider>
        </body>
      </html>
    );
}
