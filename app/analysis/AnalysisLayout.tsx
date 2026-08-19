// D:\profilex\profilex-fe\app\analysis\layout.tsx
import type { Metadata } from "next";
import Navbar from "@/components/dashboard/Navbar";

export const metadata: Metadata = {
  title: "Analysis | ProfileX",
  description: "Detailed resume analysis results",
};

export default function AnalysisLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="pt-4">
        {children}
      </main>
    </div>
  );
}