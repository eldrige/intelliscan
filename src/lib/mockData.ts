import { Patient, Scan, DetailedAnalysis } from "./types";

export const mockPatients: Patient[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    age: 45,
    patientId: "PAT-001",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 123-4567",
    totalScans: 5,
    lastVisit: "2024-01-15T10:30:00Z",
    riskLevel: "Low",
    createdAt: "2023-06-10T08:00:00Z",
  },
  {
    id: "2",
    name: "Maria Garcia",
    age: 52,
    patientId: "PAT-002",
    email: "maria.garcia@email.com",
    phone: "+1 (555) 234-5678",
    totalScans: 8,
    lastVisit: "2024-01-20T14:15:00Z",
    riskLevel: "Medium",
    createdAt: "2023-05-15T09:00:00Z",
  },
  {
    id: "3",
    name: "Jennifer Smith",
    age: 38,
    patientId: "PAT-003",
    email: "jennifer.smith@email.com",
    phone: "+1 (555) 345-6789",
    totalScans: 3,
    lastVisit: "2024-01-10T11:00:00Z",
    riskLevel: "Low",
    createdAt: "2023-08-20T10:00:00Z",
  },
  {
    id: "4",
    name: "Emily Chen",
    age: 48,
    patientId: "PAT-004",
    email: "emily.chen@email.com",
    phone: "+1 (555) 456-7890",
    totalScans: 12,
    lastVisit: "2024-01-18T09:30:00Z",
    riskLevel: "High",
    createdAt: "2023-03-12T08:00:00Z",
  },
  {
    id: "5",
    name: "Lisa Anderson",
    age: 41,
    patientId: "PAT-005",
    email: "lisa.anderson@email.com",
    phone: "+1 (555) 567-8901",
    totalScans: 6,
    lastVisit: "2024-01-12T13:45:00Z",
    riskLevel: "Low",
    createdAt: "2023-07-05T09:30:00Z",
  },
  {
    id: "6",
    name: "Patricia Williams",
    age: 55,
    patientId: "PAT-006",
    email: "patricia.williams@email.com",
    phone: "+1 (555) 678-9012",
    totalScans: 10,
    lastVisit: "2024-01-22T10:00:00Z",
    riskLevel: "Medium",
    createdAt: "2023-04-18T08:15:00Z",
  },
  {
    id: "7",
    name: "Linda Brown",
    age: 43,
    patientId: "PAT-007",
    email: "linda.brown@email.com",
    phone: "+1 (555) 789-0123",
    totalScans: 4,
    lastVisit: "2024-01-08T15:20:00Z",
    riskLevel: "Low",
    createdAt: "2023-09-10T10:00:00Z",
  },
  {
    id: "8",
    name: "Barbara Davis",
    age: 50,
    patientId: "PAT-008",
    email: "barbara.davis@email.com",
    phone: "+1 (555) 890-1234",
    totalScans: 7,
    lastVisit: "2024-01-16T11:30:00Z",
    riskLevel: "Medium",
    createdAt: "2023-05-25T09:00:00Z",
  },
  {
    id: "9",
    name: "Susan Miller",
    age: 47,
    patientId: "PAT-009",
    email: "susan.miller@email.com",
    phone: "+1 (555) 901-2345",
    totalScans: 9,
    lastVisit: "2024-01-19T14:00:00Z",
    riskLevel: "Low",
    createdAt: "2023-06-30T08:30:00Z",
  },
  {
    id: "10",
    name: "Jessica Wilson",
    age: 39,
    patientId: "PAT-010",
    email: "jessica.wilson@email.com",
    phone: "+1 (555) 012-3456",
    totalScans: 2,
    lastVisit: "2024-01-05T12:15:00Z",
    riskLevel: "Low",
    createdAt: "2023-10-15T10:00:00Z",
  },
];

const mockDetailedAnalysis: DetailedAnalysis = {
  lesion_characteristics:
    "Well-defined margins with smooth borders. Hypoechoic appearance consistent with benign characteristics. No architectural distortion observed.",
  anatomical_observations:
    "Located in upper outer quadrant. Lesion measures approximately 1.2cm x 0.8cm. No calcifications detected. Surrounding tissue appears normal.",
  vascular_assessment:
    "Minimal vascularity detected within the lesion. No abnormal flow patterns or increased vascularity. Color Doppler shows normal flow characteristics.",
  notable_findings: [
    "Smooth margins",
    "Homogeneous texture",
    "No calcifications",
    "Normal vascularity",
    "Well-defined borders",
  ],
  summary:
    "The analysis indicates a benign lesion with high confidence. The lesion demonstrates characteristics consistent with fibroadenoma or benign cyst. Regular follow-up recommended in 6 months. No immediate intervention required.",
};

export const mockScans: Record<string, Scan[]> = {
  "1": [
    {
      id: "scan-1-1",
      patientId: "1",
      date: "2024-01-15T10:30:00Z",
      prediction: "Benign",
      confidence: 0.87,
      imageUrl: "/api/images/scan-1-1.jpg",
      maskUrl: "/api/masks/scan-1-1-mask.png",
      maskedImageUrl: "/api/masked/scan-1-1-masked.png",
      detailedAnalysis: mockDetailedAnalysis,
    },
    {
      id: "scan-1-2",
      patientId: "1",
      date: "2023-11-10T09:15:00Z",
      prediction: "Benign",
      confidence: 0.82,
      imageUrl: "/api/images/scan-1-2.jpg",
    },
    {
      id: "scan-1-3",
      patientId: "1",
      date: "2023-09-05T14:20:00Z",
      prediction: "Benign",
      confidence: 0.79,
      imageUrl: "/api/images/scan-1-3.jpg",
    },
  ],
  "2": [
    {
      id: "scan-2-1",
      patientId: "2",
      date: "2024-01-20T14:15:00Z",
      prediction: "Malignant",
      confidence: 0.72,
      imageUrl: "/api/images/scan-2-1.jpg",
      maskUrl: "/api/masks/scan-2-1-mask.png",
      maskedImageUrl: "/api/masked/scan-2-1-masked.png",
      detailedAnalysis: {
        ...mockDetailedAnalysis,
        lesion_characteristics:
          "Irregular margins with spiculated borders. Heterogeneous echo pattern. Possible architectural distortion.",
        summary:
          "The analysis indicates suspicious findings requiring further investigation. Biopsy recommended.",
        notable_findings: [
          "Irregular margins",
          "Heterogeneous texture",
          "Possible architectural distortion",
          "Increased vascularity",
        ],
      },
    },
    {
      id: "scan-2-2",
      patientId: "2",
      date: "2023-12-15T10:00:00Z",
      prediction: "Benign",
      confidence: 0.68,
      imageUrl: "/api/images/scan-2-2.jpg",
    },
  ],
  "4": [
    {
      id: "scan-4-1",
      patientId: "4",
      date: "2024-01-18T09:30:00Z",
      prediction: "Malignant",
      confidence: 0.85,
      imageUrl: "/api/images/scan-4-1.jpg",
      maskUrl: "/api/masks/scan-4-1-mask.png",
      maskedImageUrl: "/api/masked/scan-4-1-masked.png",
      detailedAnalysis: {
        ...mockDetailedAnalysis,
        lesion_characteristics:
          "Highly irregular margins with marked spiculation. Heterogeneous internal echo pattern with areas of increased echogenicity.",
        summary:
          "High confidence malignant findings. Immediate biopsy and further diagnostic workup strongly recommended.",
        notable_findings: [
          "Highly irregular margins",
          "Marked spiculation",
          "Heterogeneous texture",
          "Increased vascularity",
          "Architectural distortion",
        ],
      },
    },
  ],
};

export function getPatientScans(patientId: string): Scan[] {
  return mockScans[patientId] || [];
}

export function getScan(patientId: string, scanId: string): Scan | undefined {
  const scans = mockScans[patientId] || [];
  return scans.find((scan) => scan.id === scanId);
}

export function getPatient(id: string): Patient | undefined {
  return mockPatients.find((p) => p.id === id);
}

