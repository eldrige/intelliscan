"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Wand2 } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import Navbar from "@/components/dashboard/Navbar";
import UploadZone from "@/components/scan/UploadZone";
import AnalysisLoader from "@/components/scan/AnalysisLoader";
import Button from "@/components/ui/Button";
import { uploadScan } from "@/lib/api";

export default function ScanUploadPage() {
  const router = useRouter();
  const params = useParams();
  const patientId = params.id as string;
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    toast.success("Image selected successfully");
  };

  const handleRemove = () => {
    setSelectedFile(null);
  };

  const handleUploadError = (message: string) => {
    toast.error(message);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      toast.error("Please select an image first");
      return;
    }

    setIsAnalyzing(true);
    try {
      // Convert file to data URL for storage
      const reader = new FileReader();
      reader.onloadend = async () => {
        const imageDataUrl = reader.result as string;
        
        // Store the image in sessionStorage with scan ID
        const scanId = `scan-${Date.now()}`;
        sessionStorage.setItem(`scan-image-${scanId}`, imageDataUrl);
        
        try {
          const result = await uploadScan(patientId, selectedFile);
          
          // Store analysis result data as well
          sessionStorage.setItem(`scan-result-${scanId}`, JSON.stringify({
            prediction: result.prediction,
            confidence: result.confidence,
            mask_url: result.mask_url,
            masked_image_url: result.masked_image_url,
          }));
          
          toast.success("Analysis complete!");
          router.push(`/patients/${patientId}/results/${scanId}?prediction=${result.prediction}&confidence=${result.confidence}`);
        } catch (error) {
          // Clean up sessionStorage on error
          sessionStorage.removeItem(`scan-image-${scanId}`);
          toast.error("Analysis failed. Please try again.");
          setIsAnalyzing(false);
        }
      };
      
      reader.onerror = () => {
        toast.error("Failed to process image");
        setIsAnalyzing(false);
      };
      
      reader.readAsDataURL(selectedFile);
    } catch (error) {
      toast.error("Analysis failed. Please try again.");
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <Navbar />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href={`/patients/${patientId}`}
          className="inline-flex items-center gap-2 text-pink-600 hover:text-pink-700 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Patient
        </Link>

        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Upload New Scan
            </h1>
            <p className="text-gray-600">
              Upload an ultrasound image for AI analysis
            </p>
          </div>

          {isAnalyzing ? (
            <AnalysisLoader />
          ) : (
            <>
              <UploadZone
                onFileSelect={handleFileSelect}
                selectedFile={selectedFile}
                onRemove={handleRemove}
                onError={handleUploadError}
              />

              <div className="mt-6 flex justify-center">
                <Button
                  onClick={handleAnalyze}
                  disabled={!selectedFile}
                  size="lg"
                  className="flex items-center gap-2"
                >
                  <Wand2 className="h-5 w-5" />
                  Analyze with AI
                </Button>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

