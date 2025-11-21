import Badge from "../ui/Badge";
import { CheckCircle, XCircle } from "lucide-react";

interface PredictionBadgeProps {
  prediction: "Benign" | "Malignant";
  confidence: number;
}

export default function PredictionBadge({
  prediction,
  confidence,
}: PredictionBadgeProps) {
  const isBenign = prediction === "Benign";
  const confidencePercent = (confidence * 100).toFixed(1);

  return (
    <div className="flex items-center gap-3">
      {isBenign ? (
        <CheckCircle className="h-8 w-8 text-green-600" />
      ) : (
        <XCircle className="h-8 w-8 text-red-600" />
      )}
      <div>
        <Badge
          variant={isBenign ? "success" : "danger"}
          size="md"
          className="text-lg px-4 py-2"
        >
          {prediction}
        </Badge>
        <p className="text-sm text-gray-600 mt-1">
          Confidence: {confidencePercent}%
        </p>
      </div>
    </div>
  );
}

