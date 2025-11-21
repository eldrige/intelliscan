import { Suspense } from "react";
import { Users, FileScan, Clock } from "lucide-react";
import Navbar from "@/components/dashboard/Navbar";
import StatsCard from "@/components/dashboard/StatsCard";
import PatientList from "@/components/dashboard/PatientList";
import { getDashboardStats, getPatients } from "@/lib/api";
import { Skeleton } from "@/components/ui/Loading";

async function DashboardStats() {
  const stats = await getDashboardStats();
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <StatsCard
        title="Total Patients"
        value={stats.totalPatients}
        icon={Users}
        trend={{ value: 12, isPositive: true }}
      />
      <StatsCard
        title="Scans This Month"
        value={stats.scansThisMonth}
        icon={FileScan}
        trend={{ value: 8, isPositive: true }}
      />
      <StatsCard
        title="Pending Reviews"
        value={stats.pendingReviews}
        icon={Clock}
      />
    </div>
  );
}

async function PatientsSection() {
  const patients = await getPatients();
  return <PatientList patients={patients} />;
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <Navbar />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

        <Suspense
          fallback={
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-32" />
              ))}
            </div>
          }
        >
          <DashboardStats />
        </Suspense>

        <Suspense
          fallback={
            <div className="space-y-4">
              <Skeleton className="h-12" />
              <Skeleton className="h-64" />
            </div>
          }
        >
          <PatientsSection />
        </Suspense>
      </main>
    </div>
  );
}

