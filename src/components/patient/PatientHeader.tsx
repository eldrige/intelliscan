import Card from "../ui/Card";
import Avatar from "../ui/Avatar";
import Badge from "../ui/Badge";
import { Patient } from "@/lib/types";
import { getRiskLevelColor } from "@/lib/utils";

interface PatientHeaderProps {
  patient: Patient;
}

export default function PatientHeader({ patient }: PatientHeaderProps) {
  return (
    <Card className="p-6 mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-6">
        <Avatar name={patient.name} size="lg" />
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{patient.name}</h1>
              <p className="text-gray-600 mt-1">Patient ID: {patient.patientId}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Badge variant="info" size="md">
                Age: {patient.age}
              </Badge>
              <Badge
                variant={
                  patient.riskLevel === "High"
                    ? "danger"
                    : patient.riskLevel === "Medium"
                    ? "warning"
                    : "success"
                }
                size="md"
              >
                Risk: {patient.riskLevel}
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

