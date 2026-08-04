import { useState } from "react";
import { FileText, Calendar, Leaf, Droplets, TrendingUp, Download, Sparkles } from "lucide-react";
import { jsPDF } from "jspdf";
import DashboardLayout from "@/components/layout/DashboardLayout";
import SectionHeader from "@/components/dashboard/SectionHeader";
import Button from "@/components/ui/Button";

function Reports() {
  const [reportType, setReportType] = useState("sustainability");
  const [dateRange, setDateRange] = useState("month");
  const [generating, setGenerating] = useState(false);
  const [previewData, setPreviewData] = useState({
    title: "Sustainability & Environmental Impact Report",
    rangeLabel: "July 2026 (Month-to-Date)",
    wasteSorted: "2,450 kg",
    co2Saved: "4.8 Tons",
    waterSaved: "14,200 L",
    efficiency: "88.5%",
    highlights: [
      "Diverted 2.45 Tons of textile waste from regional landfills.",
      "Conserved approximately 14,200 Liters of industrial water.",
      "Prevented 4.8 Tons of greenhouse gas (CO2 equivalent) emissions.",
      "Achieved an overall sorting and recycling processing yield of 88.5%."
    ]
  });

  const handleTypeChange = (e) => {
    const val = e.target.value;
    setReportType(val);
    updatePreview(val, dateRange);
  };

  const handleRangeChange = (e) => {
    const val = e.target.value;
    setDateRange(val);
    updatePreview(reportType, val);
  };

  const updatePreview = (type, range) => {
    setGenerating(true);
    setTimeout(() => {
      let title = "";
      let rangeLabel = "";
      let wasteSorted = "";
      let co2Saved = "";
      let waterSaved = "";
      let efficiency = "";
      let highlights = [];

      // Range Label
      if (range === "month") rangeLabel = "July 2026 (Month-to-Date)";
      else if (range === "quarter") rangeLabel = "Q2 2026 (Past Quarter)";
      else rangeLabel = "2026 Cumulative (Year-to-Date)";

      // Data sets
      if (type === "sustainability") {
        title = "Sustainability & Environmental Impact Report";
        wasteSorted = range === "month" ? "2,450 kg" : range === "quarter" ? "8,820 kg" : "24,500 kg";
        co2Saved = range === "month" ? "4.8 Tons" : range === "quarter" ? "17.4 Tons" : "48.2 Tons";
        waterSaved = range === "month" ? "14,200 L" : range === "quarter" ? "51,200 L" : "142,000 L";
        efficiency = "88.5%";
        highlights = [
          `Processed and diverted ${wasteSorted} of textile items from waste streams.`,
          `Conserved approximately ${waterSaved} of water through recycling loops.`,
          `Prevented ${co2Saved} of carbon equivalent emissions into the atmosphere.`,
          `Maintained processing efficiency at a high standard of ${efficiency}.`
        ];
      } else if (type === "processing") {
        title = "Textile Material Processing & Sorting Audit";
        wasteSorted = range === "month" ? "3,120 kg" : range === "quarter" ? "9,450 kg" : "28,200 kg";
        co2Saved = range === "month" ? "3.2 Tons" : range === "quarter" ? "9.8 Tons" : "28.5 Tons";
        waterSaved = range === "month" ? "8,500 L" : range === "quarter" ? "26,100 L" : "78,500 L";
        efficiency = "91.2%";
        highlights = [
          `Logged a total throughput volume of ${wasteSorted} of mixed fabrics.`,
          `Optimized automated sorting yields, achieving ${efficiency} fiber purity.`,
          `Mitigated CO2 footprint impacts by ${co2Saved} through local recycling hubs.`,
          `Recovered high-grade cotton and denim batches totaling 64% of volume.`
        ];
      } else {
        title = "Compliance & Stakeholder Environmental Summary";
        wasteSorted = range === "month" ? "1,980 kg" : range === "quarter" ? "6,120 kg" : "18,400 kg";
        co2Saved = range === "month" ? "3.9 Tons" : range === "quarter" ? "12.1 Tons" : "36.5 Tons";
        waterSaved = range === "month" ? "11,500 L" : range === "quarter" ? "35,600 L" : "107,000 L";
        efficiency = "94.8%";
        highlights = [
          `Satisfied ESG standards with audited compliance reporting for ${rangeLabel}.`,
          `Diverted ${wasteSorted} of textile byproduct scraps from landfill waste lines.`,
          `Achieved water savings metric of ${waterSaved} against target limits.`,
          `Averaged a verified recycler processing efficiency rate of ${efficiency}.`
        ];
      }

      setPreviewData({
        title,
        rangeLabel,
        wasteSorted,
        co2Saved,
        waterSaved,
        efficiency,
        highlights
      });
      setGenerating(false);
    }, 400);
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    let y = 20;

    // Header styling
    doc.setFontSize(22);
    doc.setTextColor(16, 185, 129); // Brand emerald primary
    doc.text("AI Textile Waste Intelligence Platform", 20, y);

    y += 8;
    doc.setDrawColor(226, 232, 240);
    doc.line(20, y, 190, y);

    y += 12;
    doc.setFontSize(14);
    doc.setTextColor(30, 41, 59); // Slate-800
    doc.text(previewData.title, 20, y);

    y += 8;
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139); // Slate-500
    doc.text(`Timeframe: ${previewData.rangeLabel}`, 20, y);
    doc.text(`Report Compiled On: ${new Date().toLocaleString()}`, 20, y + 5);

    y += 20;
    doc.setFontSize(13);
    doc.setTextColor(30, 41, 59);
    doc.text("Environmental Performance Metrics", 20, y);

    y += 8;
    doc.setFontSize(11);
    doc.text(`• Total Textile Waste Logged & Processed: ${previewData.wasteSorted}`, 25, y);
    y += 8;
    doc.text(`• Prevented Carbon Footprint Emissions: ${previewData.co2Saved}`, 25, y);
    y += 8;
    doc.text(`• Conserved Process Water Volume: ${previewData.waterSaved}`, 25, y);
    y += 8;
    doc.text(`• Process Reclamation Efficiency: ${previewData.efficiency}`, 25, y);

    y += 20;
    doc.setFontSize(13);
    doc.text("Audit Highlights & Key Findings", 20, y);

    y += 8;
    doc.setFontSize(10);
    previewData.highlights.forEach((highlight) => {
      const splitText = doc.splitTextToSize(`- ${highlight}`, 165);
      doc.text(splitText, 25, y);
      y += splitText.length * 6 + 2;
    });

    y += 15;
    doc.setFontSize(10);
    doc.setTextColor(148, 163, 184); // Slate-400
    doc.text("Generated & Verified by AI Textile Waste Compliance Services", 20, y);

    doc.save(`${previewData.title.toLowerCase().replace(/ /g, "_")}_report.pdf`);
  };

  return (
    <DashboardLayout>
      <SectionHeader
        title="Sustainability Reports"
        subtitle="Review, customize, and compile professional sustainability reports for environmental audit compliance."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left mt-6">
        {/* Left Options Form */}
        <div className="lg:col-span-1 bg-surface border border-border-custom rounded-2xl p-6 shadow-sm h-fit">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-9 h-9 rounded-lg bg-primary/5 text-primary border border-primary/10 flex items-center justify-center">
              <FileText size={18} />
            </div>
            <h2 className="text-base font-bold text-text-primary">
              Report Criteria
            </h2>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">
                Report Type
              </label>
              <select
                value={reportType}
                onChange={handleTypeChange}
                className="w-full rounded-xl border border-border-custom bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all cursor-pointer"
              >
                <option value="sustainability">Sustainability & CO2 Savings</option>
                <option value="processing">Processing & Sorting Audit</option>
                <option value="compliance">ESG Compliance Summary</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">
                Date Range
              </label>
              <select
                value={dateRange}
                onChange={handleRangeChange}
                className="w-full rounded-xl border border-border-custom bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all cursor-pointer"
              >
                <option value="month">Current Month</option>
                <option value="quarter">Last Quarter</option>
                <option value="year">Year to Date</option>
              </select>
            </div>

            <div className="pt-4 border-t border-border-custom">
              <Button
                onClick={handleDownloadPDF}
                disabled={generating}
                className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded-xl shadow-md shadow-primary/10 hover:shadow-primary/20 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
              >
                <Download size={16} />
                Download PDF Report
              </Button>
            </div>
          </div>
        </div>

        {/* Right Live Preview */}
        <div className="lg:col-span-2 bg-surface border border-border-custom rounded-2xl p-6 md:p-8 shadow-sm">
          {generating ? (
            <div className="h-96 flex flex-col items-center justify-center text-center text-text-secondary">
              <div className="w-8 h-8 border-4 border-slate-100 border-t-primary rounded-full animate-spin mb-4" />
              <p className="font-semibold text-sm">Compiling Report Preview...</p>
            </div>
          ) : (
            <div>
              {/* Preview Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-6 border-b border-border-custom mb-6">
                <div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-primary/5 text-primary border border-primary/20 mb-2">
                    <Sparkles size={10} /> Live Preview
                  </span>
                  <h3 className="text-xl font-bold text-text-primary leading-tight">
                    {previewData.title}
                  </h3>
                  <p className="text-xs text-text-secondary mt-1 font-semibold flex items-center gap-1.5">
                    <Calendar size={13} /> {previewData.rangeLabel}
                  </p>
                </div>
              </div>

              {/* Preview Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                  <span className="block text-[10px] font-bold text-text-secondary uppercase tracking-wider">
                    Waste Processed
                  </span>
                  <span className="block text-lg font-black text-text-primary mt-1">
                    {previewData.wasteSorted}
                  </span>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                  <span className="block text-[10px] font-bold text-text-secondary uppercase tracking-wider">
                    Carbon Avoided
                  </span>
                  <span className="block text-lg font-black text-primary mt-1 flex items-center gap-1">
                    <Leaf size={16} className="text-primary" /> {previewData.co2Saved}
                  </span>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                  <span className="block text-[10px] font-bold text-text-secondary uppercase tracking-wider">
                    Water Conserved
                  </span>
                  <span className="block text-lg font-black text-blue-600 mt-1 flex items-center gap-1">
                    <Droplets size={16} /> {previewData.waterSaved}
                  </span>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                  <span className="block text-[10px] font-bold text-text-secondary uppercase tracking-wider">
                    Process Efficiency
                  </span>
                  <span className="block text-lg font-black text-text-primary mt-1 flex items-center gap-1">
                    <TrendingUp size={16} /> {previewData.efficiency}
                  </span>
                </div>
              </div>

              {/* Highlights & Audit Details */}
              <div>
                <h4 className="text-sm font-bold text-text-primary uppercase tracking-wide mb-4">
                  Audit Highlights & Key Findings
                </h4>

                <ul className="space-y-3.5">
                  {previewData.highlights.map((highlight, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm text-text-primary leading-relaxed font-medium"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Reports;