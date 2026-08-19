// app/dashboard/page.tsx
"use client";

import { useEffect, useState } from "react";
import Dashboard from "@/components/dashboard/Dashboard";
import DashboardStatsCards from "@/components/dashboard/DashboardStatsCards";
import ResumeSummary from "./ResumeSummary";

export default function DashboardMainPage() {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const t = localStorage.getItem("token");
    setToken(t);
  }, []);

  return (
    <>
      <Dashboard />

      {/* ✅ Use here */}
      {token && <ResumeSummary token={token} />}

      <DashboardStatsCards />
    </>
  );
}
