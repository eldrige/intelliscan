import { notFound } from "next/navigation";
import { ArrowLeft, Plus } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/dashboard/Navbar";
import PatientHeader from "@/components/patient/PatientHeader";
import PatientStats from "@/components/patient/PatientStats";
import ScanHistory from "@/components/patient/ScanHistory";
import Button from "@/components/ui/Button";
import { getPatient, getPatientScans } from "@/lib/api";
import { Skeleton } from "@/components/ui/Loading";

async function PatientContent({ id }: { id: string }) {
  try {
    const [patient, scans] = await Promise.all([
      getPatient(id),
      getPatientScans(id),
    ]);

    if (!patient) {
      notFound();
    }

    return (
      <>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-pink-600 hover:text-pink-700 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        <PatientHeader patient={patient} />
        <PatientStats patient={patient} />

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Scans</h2>
          <Link href={`/patients/${id}/scan`}>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              New Scan
            </Button>
          </Link>
        </div>

        <ScanHistory scans={scans} patientId={id} />
      </>
    );
  } catch (error) {
    notFound();
  }
}

export default async function PatientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <Navbar />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <PatientContent id={id} />
      </main>
    </div>
  );
}

