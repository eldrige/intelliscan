import { ScanAnalysisResponse, Patient, Scan, DashboardStats } from "./types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

// Mock delay for development
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Authentication
export async function login(email: string, password: string) {
  await delay(500);
  // Mock authentication - in production, this would call your backend
  if (email === "admin@breastscan.ai" && password === "admin123") {
    return { success: true, user: { email, name: "Admin User" } };
  }
  throw new Error("Invalid credentials");
}

// Dashboard Stats
export async function getDashboardStats(): Promise<DashboardStats> {
  await delay(300);
  return {
    totalPatients: 127,
    scansThisMonth: 342,
    pendingReviews: 8,
  };
}

// Patients
export async function getPatients(): Promise<Patient[]> {
  await delay(400);
  const { mockPatients } = await import("./mockData");
  return mockPatients;
}

export async function getPatient(id: string): Promise<Patient> {
  await delay(300);
  const { getPatient: getMockPatient } = await import("./mockData");
  const patient = getMockPatient(id);
  if (!patient) {
    throw new Error("Patient not found");
  }
  return patient;
}

export async function createPatient(patient: Partial<Patient>): Promise<Patient> {
  await delay(500);
  // Mock implementation
  return {
    id: Date.now().toString(),
    name: patient.name || "",
    age: patient.age || 0,
    patientId: `PAT-${Date.now()}`,
    totalScans: 0,
    lastVisit: new Date().toISOString(),
    riskLevel: "Low",
    createdAt: new Date().toISOString(),
  };
}

// Scans
export async function getPatientScans(patientId: string): Promise<Scan[]> {
  await delay(300);
  const { getPatientScans: getMockScans } = await import("./mockData");
  return getMockScans(patientId);
}

export async function getScan(patientId: string, scanId: string): Promise<Scan> {
  await delay(300);
  const { getScan: getMockScan } = await import("./mockData");
  const scan = getMockScan(patientId, scanId);
  if (!scan) {
    throw new Error("Scan not found");
  }
  return scan;
}

export async function uploadScan(
  patientId: string,
  file: File
): Promise<ScanAnalysisResponse> {
  await delay(2000); // Simulate analysis time
  
  // Mock response
  return {
    prediction: Math.random() > 0.5 ? "Benign" : "Malignant",
    confidence: 0.65 + Math.random() * 0.3,
    message: "Analysis complete with CNN classification and detailed LLM analysis",
    mask_url: "/api/masks/sample-mask.png",
    masked_image_url: "/api/masked/sample-masked.png",
    detailed_analysis: {
      lesion_characteristics: "Well-defined margins with smooth borders. Hypoechoic appearance consistent with benign characteristics.",
      anatomical_observations: "Located in upper outer quadrant. No architectural distortion observed.",
      vascular_assessment: "Minimal vascularity detected. No abnormal flow patterns.",
      notable_findings: ["Smooth margins", "Homogeneous texture", "No calcifications"],
      summary: "The analysis indicates a benign lesion with high confidence. Regular follow-up recommended.",
    },
  };
}

