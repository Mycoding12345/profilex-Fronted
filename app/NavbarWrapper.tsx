"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/dashboard/Navbar";
import Footer from "@/components/Footer/Footer";

export default function NavbarFooterWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Hide navbar and footer on home page and auth pages
  const hidePaths = ["/", "/auth/login", "/auth/signup"];
  const hideLayout = hidePaths.includes(pathname);

  return (
    <>
      {!hideLayout && <Navbar />}
      {children}
      {!hideLayout && <Footer />}
    </>
  );
}
