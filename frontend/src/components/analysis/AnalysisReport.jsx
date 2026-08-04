import {
  CheckCircle2,
  Leaf,
  Recycle,
  Download,
} from "lucide-react";
import { generatePDF } from "@/utils/pdfGenerator";
import Button from "@/components/ui/Button";

function InfoCard({ title, value }) {
  return (
    <div className="rounded-xl border border-border-custom bg-slate-50/50 p-4 text-left">
      <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider">
        {title}
      </p>

      <h3 className="font-extrabold text-base text-text-primary mt-1.5 leading-tight">
        {value}
      </h3>
    </div>
  );
}

function ConfidenceBadge({ confidence }) {
  let badgeClass = "bg-red-50 text-danger border border-red-200/50";

  if (confidence >= 95) {
    badgeClass = "bg-emerald-50 text-emerald-700 border border-emerald-200/50";
  } else if (confidence >= 80) {
    badgeClass = "bg-amber-50 text-amber-700 border border-amber-200/50";
  }

  return (
    <span
      className={`px-3 py-1 rounded-full font-bold text-xs border ${badgeClass}`}
    >
      {confidence.toFixed(2)}%
    </span>
  );
}

function AnalysisReport({
    result,
    imageNumber
}) {
  return (
    <div className="space-y-8">

      <div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

          <div>
            <h2 className="text-xl font-bold text-text-primary">
              AI Analysis Report
            </h2>

            <p className="text-xs font-semibold text-text-secondary mt-1">
              Image {imageNumber}
            </p>
          </div>

          <Button
            onClick={() => generatePDF(result, imageNumber)}
            variant="outline"
            className="flex items-center justify-center gap-2 border-primary text-primary hover:bg-primary/5 py-2.5 px-4 text-xs font-bold shadow-sm cursor-pointer shrink-0"
          >
            <Download size={14} />
            Download PDF
          </Button>

        </div>

        <p className="text-xs text-text-secondary mt-2">
          Generated using AI-powered textile classification.
        </p>

      </div>

      <div className="grid grid-cols-2 gap-4">

        <InfoCard
          title="Fabric Type"
          value={result.fabric_type}
        />

        <div className="rounded-xl border border-border-custom bg-slate-50/50 p-4 text-left">
          <p className="text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-2">
            Confidence
          </p>

          <ConfidenceBadge
            confidence={result.confidence}
          />
          <p className="text-[10px] font-semibold text-text-secondary mt-2">
            {result.confidence >= 90
              ? "Very High Confidence"
              : result.confidence >= 70
              ? "High Confidence"
              : result.confidence >= 50
              ? "Moderate Confidence"
              : "Low Confidence"}
          </p>
        </div>

        <InfoCard
          title="Quality"
          value={result.quality}
        />

        <InfoCard
          title="Reusability"
          value={result.reusability}
        />

        <InfoCard
          title="Recyclability"
          value={result.recyclability}
        />

        <InfoCard
          title="Recycling Method"
          value={result.recycling_method}
        />

      </div>

      <div className="rounded-xl border border-border-custom p-5 text-left bg-white">
        <div className="flex items-center gap-2 mb-4">
          <Recycle
            size={18}
            className="text-primary"
          />

          <h3 className="font-bold text-sm text-text-primary uppercase tracking-wide">
            Recommended Products
          </h3>
        </div>

        <div className="space-y-3">
          {(result.recommended_products || []).map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2.5 text-sm text-text-primary font-medium"
            >
              <CheckCircle2
                size={16}
                className="text-primary shrink-0"
              />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-border-custom p-5 text-left bg-white">
        <div className="flex items-center gap-2 mb-3">
          <Leaf
            size={18}
            className="text-primary"
          />

          <h3 className="font-bold text-sm text-text-primary uppercase tracking-wide">
            Environmental Impact
          </h3>
        </div>

        <p className="text-sm text-text-secondary leading-relaxed">
          {result.environmental_impact}
        </p>
      </div>

    </div>
  );
}

export default AnalysisReport;