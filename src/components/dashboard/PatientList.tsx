"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Plus, Calendar } from "lucide-react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import Input from "../ui/Input";
import Avatar from "../ui/Avatar";
import { Patient } from "@/lib/types";
import { formatDate } from "@/lib/utils";

interface PatientListProps {
  patients: Patient[];
  onAddPatient?: () => void;
}

export default function PatientList({ patients, onAddPatient }: PatientListProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.patientId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Card className="p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Patient Directory</h2>
        <div className="flex gap-3">
          <div className="flex-1 sm:flex-initial sm:w-64">
            <Input
              placeholder="Search patients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full"
            />
          </div>
          <Button onClick={onAddPatient} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Add Patient</span>
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-pink-100">
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                Patient
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                Age
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                Scans
              </th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                Last Scan
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-8 text-center text-gray-500">
                  No patients found
                </td>
              </tr>
            ) : (
              filteredPatients.map((patient) => (
                <tr
                  key={patient.id}
                  onClick={() => router.push(`/patients/${patient.id}`)}
                  className="border-b border-pink-50 hover:bg-pink-50/50 cursor-pointer transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={patient.name} size="sm" />
                      <div>
                        <p className="font-medium text-gray-900">{patient.name}</p>
                        <p className="text-sm text-gray-500">{patient.patientId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-gray-700">{patient.age}</td>
                  <td className="py-4 px-4 text-gray-700">{patient.totalScans}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">{formatDate(patient.lastVisit)}</span>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

