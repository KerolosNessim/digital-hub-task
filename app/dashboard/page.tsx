import { Suspense } from "react";
import DashboardFetcher from "./DashboardFetcher";
import { DashboardSkeleton } from "@/components/layout/dashboard-skeleton";

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardFetcher />
    </Suspense>
  );
}
