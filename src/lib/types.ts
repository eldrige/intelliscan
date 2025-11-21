// API Response Types
export interface ScanAnalysisResponse {
  prediction: "Benign" | "Malignant";
  confidence: number;
  message: string;
  mask_url: string;
  masked_image_url: string;
  detailed_analysis: DetailedAnalysis;
}

export interface DetailedAnalysis {
  lesion_characteristics: string;
  anatomical_observations: string;
  vascular_assessment: string;
  notable_findings: string[];
  summary: string;
}

// Patient Types
export interface Patient {
  id: string;
  name: string;
  age: number;
  patientId: string;
  email?: string;
  phone?: string;
  totalScans: number;
  lastVisit: string;
  riskLevel: "Low" | "Medium" | "High";
  createdAt: string;
}

export interface Scan {
  id: string;
  patientId: string;
  date: string;
  prediction: "Benign" | "Malignant";
  confidence: number;
  imageUrl: string;
  maskUrl?: string;
  maskedImageUrl?: string;
  detailedAnalysis?: DetailedAnalysis;
}

// Dashboard Stats
export interface DashboardStats {
  totalPatients: number;
  scansThisMonth: number;
  pendingReviews: number;
}

// Form Types
export interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

