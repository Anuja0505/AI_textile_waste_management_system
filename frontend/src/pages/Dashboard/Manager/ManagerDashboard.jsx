import { Leaf, Droplets, TrendingUp, Globe } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import DashboardCard from "@/components/dashboard/DashboardCard";
import StatsGrid from "@/components/dashboard/StatsGrid";
import SectionHeader from "@/components/dashboard/SectionHeader";
import RecentActivity from "@/components/dashboard/RecentActivity";

const activities = [
  {
    title: "Approved sustainability audit report for Q2",
    time: "30 minutes ago",
  },
  {
    title: "Calculated environmental savings for cotton waste batch #1023",
    time: "4 hours ago",
  },
  {
    title: "Published sustainability efficiency metrics to dashboard",
    time: "Yesterday",
  },
];

function ManagerDashboard() {
  return (
    <DashboardLayout>
      <SectionHeader
        title="Sustainability Manager Dashboard"
        subtitle="Analyze environmental savings, monitor textile waste recycling rates, and generate compliance reports."
      />

      <StatsGrid>
        <DashboardCard
          title="Overall Recycling Rate"
          value="88.5%"
          subtitle="Target: 90%"
          icon={TrendingUp}
        />
        <DashboardCard
          title="Carbon Saved"
          value="4.8 Tons"
          subtitle="CO2 Equivalent"
          icon={Leaf}
        />
        <DashboardCard
          title="Water Saved"
          value="14,200 L"
          subtitle="Process reduction"
          icon={Droplets}
        />
        <DashboardCard
          title="Total Diverted Waste"
          value="6,820 kg"
          subtitle="Saved from landfill"
          icon={Globe}
        />
      </StatsGrid>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <RecentActivity activities={activities} />

        {/* Quick welcome summary card */}
        <div className="bg-surface border border-border-custom rounded-2xl p-6 shadow-sm flex flex-col justify-between text-left mt-8">
          <div>
            <h3 className="text-lg font-bold text-text-primary mb-2">
              Environmental Insights
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Track carbon footprint reductions and water conservation metrics in real time. Use the <strong>Analytics</strong> sidebar options to generate details and export files for audit compliance.
            </p>
          </div>
          <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs text-text-secondary">
            Weekly analytics summaries are auto-compiled every Sunday at midnight.
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ManagerDashboard;