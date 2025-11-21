"use client";

import { useState } from "react";
import { ZoomIn, ZoomOut, Image as ImageIcon, AlertCircle } from "lucide-react";
import Card from "../ui/Card";
import Button from "../ui/Button";

interface ImageViewerProps {
  originalUrl: string;
  maskedUrl?: string;
  title?: string;
}

export default function ImageViewer({
  originalUrl,
  maskedUrl,
  title,
}: ImageViewerProps) {
  const [zoom, setZoom] = useState(1);
  const [selectedImage, setSelectedImage] = useState<"original" | "masked">(
    "original"
  );
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  const handleZoomIn = () => setZoom((z) => Math.min(z + 0.1, 2));
  const handleZoomOut = () => setZoom((z) => Math.max(z - 0.1, 0.5));
  const handleResetZoom = () => setZoom(1);

  const currentImageUrl = selectedImage === "original" ? originalUrl : maskedUrl || originalUrl;

  return (
    <Card className="p-6">
      {title && (
        <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      )}
      <div className="space-y-4">
        <div className="relative border-2 border-pink-200 rounded-lg overflow-hidden bg-gray-100 shadow-inner">
          <div className="relative w-full min-h-[400px] max-h-[600px] flex items-center justify-center overflow-auto p-4">
            {imageError ? (
              <div className="flex flex-col items-center justify-center text-gray-500 py-12">
                <AlertCircle className="h-12 w-12 mb-4 text-red-400" />
                <p className="text-sm">Failed to load image</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setImageError(false);
                    setImageLoading(true);
                    setSelectedImage("original");
                  }}
                  className="mt-4"
                >
                  Try Again
                </Button>
              </div>
            ) : (
              <>
                {imageLoading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-100/90 backdrop-blur-sm z-10 rounded-lg">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-8 h-8 border-4 border-pink-500 border-t-transparent rounded-full animate-spin" />
                      <p className="text-sm text-gray-600">Loading image...</p>
                    </div>
                  </div>
                )}
                <img
                  src={currentImageUrl}
                  alt={selectedImage === "original" ? "Original scan" : "Segmented scan"}
                  className="max-w-full max-h-full object-contain rounded-lg transition-transform duration-200"
                  style={{ transform: `scale(${zoom})` }}
                  onError={() => {
                    setImageError(true);
                    setImageLoading(false);
                  }}
                  onLoad={() => {
                    setImageError(false);
                    setImageLoading(false);
                  }}
                />
              </>
            )}
          </div>
        </div>

        {maskedUrl && (
          <div className="flex gap-2">
            <Button
              variant={selectedImage === "original" ? "primary" : "outline"}
              size="sm"
              onClick={() => {
                setSelectedImage("original");
                setImageError(false);
                setImageLoading(true);
              }}
              className="flex-1"
            >
              Original
            </Button>
            <Button
              variant={selectedImage === "masked" ? "primary" : "outline"}
              size="sm"
              onClick={() => {
                setSelectedImage("masked");
                setImageError(false);
                setImageLoading(true);
              }}
              className="flex-1"
            >
              Segmented
            </Button>
          </div>
        )}

        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleZoomOut}
            disabled={zoom <= 0.5 || imageError}
            title="Zoom out"
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="text-sm text-gray-600 min-w-[80px] text-center font-medium">
            {Math.round(zoom * 100)}%
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={handleZoomIn}
            disabled={zoom >= 2 || imageError}
            title="Zoom in"
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
          {zoom !== 1 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleResetZoom}
              className="ml-2 text-xs"
              title="Reset zoom"
            >
              Reset
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}

