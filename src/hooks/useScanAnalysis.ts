import { useState } from "react";
import { ScanAnalysisResponse } from "@/lib/types";
import { uploadScan } from "@/lib/api";

export function useScanAnalysis() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const analyzeScan = async (patientId: string, file: File) => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const result = await uploadScan(patientId, file);
      return result;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setIsAnalyzing(false);
    }
  };

  return { analyzeScan, isAnalyzing, error };
}

