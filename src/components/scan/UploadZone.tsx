"use client";

import { useCallback, useState, useEffect } from "react";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import Card from "../ui/Card";
import { cn } from "@/lib/utils";

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  selectedFile: File | null;
  onRemove: () => void;
  onError?: (message: string) => void;
}

export default function UploadZone({
  onFileSelect,
  selectedFile,
  onRemove,
  onError,
}: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Create preview URL when file is selected
  useEffect(() => {
    if (selectedFile && selectedFile.type.startsWith("image/")) {
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);

      // Cleanup function to revoke the object URL
      return () => {
        URL.revokeObjectURL(url);
      };
    } else {
      setPreviewUrl(null);
    }
  }, [selectedFile]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const validateImageFile = useCallback((file: File): boolean => {
    if (!file.type.startsWith("image/")) {
      return false;
    }
    // Check file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return false;
    }
    return true;
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const files = Array.from(e.dataTransfer.files);
      const imageFile = files.find((file) => validateImageFile(file));
      if (imageFile) {
        onFileSelect(imageFile);
      } else {
        const firstFile = files[0];
        if (firstFile) {
          if (!firstFile.type.startsWith("image/")) {
            onError?.("Please select an image file (JPEG, PNG, etc.)");
          } else if (firstFile.size > 10 * 1024 * 1024) {
            onError?.("File size must be less than 10MB");
          }
        }
      }
    },
    [onFileSelect, validateImageFile, onError]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        const file = files[0];
        if (validateImageFile(file)) {
          onFileSelect(file);
        } else {
          if (!file.type.startsWith("image/")) {
            onError?.("Please select an image file (JPEG, PNG, etc.)");
          } else if (file.size > 10 * 1024 * 1024) {
            onError?.("File size must be less than 10MB");
          }
        }
      }
      // Reset input so the same file can be selected again
      e.target.value = "";
    },
    [onFileSelect, validateImageFile, onError]
  );

  if (selectedFile) {
    return (
      <Card className="p-6">
        <div className="space-y-4">
          {/* Image Preview */}
          {previewUrl ? (
            <div className="relative w-full rounded-lg overflow-hidden border-2 border-pink-200 bg-gray-100 shadow-inner">
              <div className="w-full min-h-[300px] max-h-[600px] flex items-center justify-center p-4">
                <img
                  src={previewUrl}
                  alt="Preview of uploaded scan"
                  className="max-w-full max-h-full object-contain rounded-lg"
                  onError={() => {
                    // Fallback if image fails to load
                    setPreviewUrl(null);
                  }}
                />
              </div>
              <button
                onClick={onRemove}
                className="absolute top-3 right-3 p-2 bg-white/95 backdrop-blur-sm rounded-full text-gray-600 hover:text-red-600 hover:bg-white transition-all shadow-lg hover:scale-110"
                aria-label="Remove file"
                title="Remove image"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <div className="w-full h-64 rounded-lg bg-pink-100 flex items-center justify-center border-2 border-pink-200">
              <div className="text-center">
                <ImageIcon className="h-16 w-16 text-pink-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Loading preview...</p>
              </div>
            </div>
          )}

          {/* File Info */}
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="font-medium text-gray-900">{selectedFile.name}</p>
              <p className="text-sm text-gray-500">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB • {selectedFile.type}
              </p>
            </div>
            <button
              onClick={onRemove}
              className="p-2 text-gray-400 hover:text-red-600 transition-colors"
              aria-label="Remove file"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card
      className={cn(
        "p-12 border-2 border-dashed transition-all duration-200",
        isDragging
          ? "border-pink-500 bg-pink-50"
          : "border-pink-200 hover:border-pink-300"
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="text-center">
        <div className="mx-auto w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center mb-4">
          <Upload className="h-8 w-8 text-pink-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Drag & drop your ultrasound image
        </h3>
        <p className="text-gray-600 mb-4">or</p>
        <label className="inline-block">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileInput}
            className="hidden"
            aria-label="Upload image file"
          />
          <span className="inline-flex items-center px-6 py-3 rounded-lg bg-gradient-to-r from-pink-500 to-rose-500 text-white font-medium cursor-pointer hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg shadow-pink-200/50">
            Browse Files
          </span>
        </label>
        <p className="text-sm text-gray-500 mt-4">
          Supported formats: JPEG, PNG, DICOM
        </p>
      </div>
    </Card>
  );
}

