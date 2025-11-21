"use client";

import { useRouter } from "next/navigation";
import { Calendar, Eye } from "lucide-react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import Badge from "../ui/Badge";
import { Scan } from "@/lib/types";
import { formatDateTime } from "@/lib/utils";

interface ScanHistoryProps {
  scans: Scan[];
  patientId: string;
}

export default function ScanHistory({ scans, patientId }: ScanHistoryProps) {
  const router = useRouter();

  if (scans.length === 0) {
    return (
      <Card className="p-8 text-center">
        <p className="text-gray-500">No scans available for this patient.</p>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Scan History</h2>
      <div className="space-y-4">
        {scans.map((scan) => (
          <div
            key={scan.id}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 border border-pink-100 rounded-lg hover:bg-pink-50/50 transition-colors"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">
                  {formatDateTime(scan.date)}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Badge
                  variant={scan.prediction === "Benign" ? "success" : "danger"}
                  size="sm"
                >
                  {scan.prediction}
                </Badge>
                <span className="text-sm text-gray-600">
                  Confidence: {(scan.confidence * 100).toFixed(1)}%
                </span>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                router.push(`/patients/${patientId}/results/${scan.id}`)
              }
              className="flex items-center gap-2"
            >
              <Eye className="h-4 w-4" />
              View
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
}

