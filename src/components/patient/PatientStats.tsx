import Card from "../ui/Card";
import { FileScan, Calendar, AlertTriangle } from "lucide-react";
import { Patient } from "@/lib/types";
import { formatDate } from "@/lib/utils";

interface PatientStatsProps {
  patient: Patient;
}

export default function PatientStats({ patient }: PatientStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <Card className="p-4">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-pink-100 p-2">
            <FileScan className="h-5 w-5 text-pink-600" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Total Scans</p>
            <p className="text-2xl font-bold text-gray-900">{patient.totalScans}</p>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-blue-100 p-2">
            <Calendar className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Last Visit</p>
            <p className="text-lg font-semibold text-gray-900">
              {formatDate(patient.lastVisit)}
            </p>
          </div>
        </div>
      </Card>

      <Card className="p-4">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-yellow-100 p-2">
            <AlertTriangle className="h-5 w-5 text-yellow-600" />
          </div>
          <div>
            <p className="text-sm text-gray-600">Risk Level</p>
            <p className="text-lg font-semibold text-gray-900">{patient.riskLevel}</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

