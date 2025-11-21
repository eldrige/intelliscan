"use client";

import { Loader2, Wand2 } from "lucide-react";
import Card from "../ui/Card";

export default function AnalysisLoader() {
  return (
    <Card className="p-12">
      <div className="text-center">
        <div className="relative inline-block mb-6">
          <Loader2 className="h-16 w-16 text-pink-500 animate-spin" />
          <Wand2 className="h-8 w-8 text-rose-500 absolute -top-2 -right-2 animate-pulse" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Analyzing with AI...
        </h3>
        <p className="text-gray-600">
          This may take a few moments. Please wait while we process your scan.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
          <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
          <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>
      </div>
    </Card>
  );
}

