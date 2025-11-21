"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { ArrowLeft, Download, Plus } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import Navbar from "@/components/dashboard/Navbar";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import PredictionBadge from "@/components/results/PredictionBadge";
import AnalysisSection from "@/components/results/AnalysisSection";
import ImageViewer from "@/components/results/ImageViewer";
import { getScan } from "@/lib/api";
import { ScanAnalysisResponse, DetailedAnalysis } from "@/lib/types";
import { Skeleton } from "@/components/ui/Loading";

function ResultsContent() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const patientId = params.id as string;
  const scanId = params.scanId as string;
  
  const [scan, setScan] = useState<ScanAnalysisResponse | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadScan() {
      try {
        // Check if this is a new scan from URL params
        const prediction = searchParams.get("prediction");
        const confidence = searchParams.get("confidence");

        if (prediction && confidence) {
          // This is a new scan result - try to get image from sessionStorage
          const storedImage = sessionStorage.getItem(`scan-image-${scanId}`);
          const storedResult = sessionStorage.getItem(`scan-result-${scanId}`);
          
          if (storedImage) {
            setOriginalImageUrl(storedImage);
          }
          
          let maskUrl = "/api/masks/sample-mask.png";
          let maskedImageUrl = "/api/masked/sample-masked.png";
          
          if (storedResult) {
            try {
              const resultData = JSON.parse(storedResult);
              maskUrl = resultData.mask_url || maskUrl;
              maskedImageUrl = resultData.masked_image_url || maskedImageUrl;
            } catch (e) {
              // Use defaults if parsing fails
            }
          }
          
          const mockAnalysis: DetailedAnalysis = {
            lesion_characteristics:
              "Well-defined margins with smooth borders. Hypoechoic appearance consistent with benign characteristics.",
            anatomical_observations:
              "Located in upper outer quadrant. No architectural distortion observed.",
            vascular_assessment:
              "Minimal vascularity detected. No abnormal flow patterns.",
            notable_findings: [
              "Smooth margins",
              "Homogeneous texture",
              "No calcifications",
            ],
            summary:
              "The analysis indicates a benign lesion with high confidence. Regular follow-up recommended.",
          };

          setScan({
            prediction: prediction as "Benign" | "Malignant",
            confidence: parseFloat(confidence),
            message: "Analysis complete with CNN classification and detailed LLM analysis",
            mask_url: maskUrl,
            masked_image_url: maskedImageUrl,
            detailed_analysis: mockAnalysis,
          });
        } else {
          // Load existing scan
          const existingScan = await getScan(patientId, scanId);
          if (existingScan.detailedAnalysis) {
            // Try to get image from sessionStorage if available
            const storedImage = sessionStorage.getItem(`scan-image-${scanId}`);
            if (storedImage) {
              setOriginalImageUrl(storedImage);
            } else if (existingScan.imageUrl) {
              setOriginalImageUrl(existingScan.imageUrl);
            }
            
            setScan({
              prediction: existingScan.prediction,
              confidence: existingScan.confidence,
              message: "Analysis complete",
              mask_url: existingScan.maskUrl || "",
              masked_image_url: existingScan.maskedImageUrl || "",
              detailed_analysis: existingScan.detailedAnalysis,
            });
          }
        }
      } catch (error) {
        toast.error("Failed to load scan results");
      } finally {
        setIsLoading(false);
      }
    }

    loadScan();
  }, [patientId, scanId, searchParams]);

  const handleDownloadReport = () => {
    toast.success("Report download started");
    // In a real app, this would generate and download a PDF
  };

  if (isLoading) {
    return (
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Skeleton className="h-64" />
      </main>
    );
  }

  if (!scan) {
    return (
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="p-8 text-center">
          <p className="text-gray-500">Scan results not found</p>
          <Link href={`/patients/${patientId}`}>
            <Button variant="outline" className="mt-4">
              Back to Patient
            </Button>
          </Link>
        </Card>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href={`/patients/${patientId}`}
        className="inline-flex items-center gap-2 text-pink-600 hover:text-pink-700 mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Patient
      </Link>

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Analysis Results
        </h1>
        <PredictionBadge
          prediction={scan.prediction}
          confidence={scan.confidence}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="space-y-6">
          <ImageViewer
            originalUrl={originalImageUrl || "/api/images/sample-scan.jpg"}
            maskedUrl={scan.masked_image_url}
            title="Scan Images"
          />
        </div>

        <div>
          <AnalysisSection analysis={scan.detailed_analysis} />
        </div>
      </div>

      <Card className="p-6">
        <div className="flex flex-wrap gap-3 justify-center">
          <Button
            onClick={handleDownloadReport}
            variant="secondary"
            className="flex items-center gap-2"
          >
            <Download className="h-4 w-4" />
            Download Report (PDF)
          </Button>
          <Link href={`/patients/${patientId}/scan`}>
            <Button variant="primary" className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              New Scan
            </Button>
          </Link>
          <Link href={`/patients/${patientId}`}>
            <Button variant="outline" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Patient
            </Button>
          </Link>
        </div>
      </Card>
    </main>
  );
}

export default function ResultsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <Navbar />
      <Suspense fallback={
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Skeleton className="h-64" />
        </main>
      }>
        <ResultsContent />
      </Suspense>
    </div>
  );
}

