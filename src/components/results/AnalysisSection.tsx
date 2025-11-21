import Card from "../ui/Card";
import Badge from "../ui/Badge";
import { DetailedAnalysis } from "@/lib/types";

interface AnalysisSectionProps {
  analysis: DetailedAnalysis;
}

export default function AnalysisSection({ analysis }: AnalysisSectionProps) {
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">
          Lesion Characteristics
        </h3>
        <p className="text-gray-700 leading-relaxed">{analysis.lesion_characteristics}</p>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">
          Anatomical Observations
        </h3>
        <p className="text-gray-700 leading-relaxed">
          {analysis.anatomical_observations}
        </p>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">
          Vascular Assessment
        </h3>
        <p className="text-gray-700 leading-relaxed">
          {analysis.vascular_assessment}
        </p>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">
          Notable Findings
        </h3>
        <div className="flex flex-wrap gap-2">
          {analysis.notable_findings.map((finding, index) => (
            <Badge key={index} variant="info" size="sm">
              {finding}
            </Badge>
          ))}
        </div>
      </Card>

      <Card className="p-6 bg-gradient-to-br from-pink-50 to-rose-50 border-pink-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Summary</h3>
        <p className="text-gray-700 leading-relaxed font-medium">
          {analysis.summary}
        </p>
      </Card>
    </div>
  );
}

