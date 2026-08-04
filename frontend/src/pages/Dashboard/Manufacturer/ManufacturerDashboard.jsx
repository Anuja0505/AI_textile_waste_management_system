import { Package, Clock, Brain, Scale } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import DashboardCard from "@/components/dashboard/DashboardCard";
import StatsGrid from "@/components/dashboard/StatsGrid";
import SectionHeader from "@/components/dashboard/SectionHeader";
import RecentActivity from "@/components/dashboard/RecentActivity";

const activities = [
  {
    title: "Uploaded 120kg Denim Scrap for AI classification",
    time: "10 minutes ago",
  },
  {
    title: "Pickup request #1024 scheduled for tomorrow",
    time: "2 hours ago",
  },
  {
    title: "Sustainability report downloaded",
    time: "Yesterday",
  },
];

function ManufacturerDashboard() {
  return (
    <DashboardLayout>
      <SectionHeader
        title="Manufacturer Dashboard"
        subtitle="Manage your textile production waste, request recycler collections, and analyze fabric items."
      />

      <StatsGrid>
        <DashboardCard
          title="Total Waste Generated"
          value="1,450 kg"
          subtitle="This month"
          icon={Scale}
        />
        <DashboardCard
          title="Pending Pickups"
          value="2 batches"
          subtitle="Scheduled"
          icon={Clock}
        />
        <DashboardCard
          title="Classified Fabrics"
          value="36 items"
          subtitle="AI Analysed"
          icon={Brain}
        />
        <DashboardCard
          title="Dispatched for Recycle"
          value="1,120 kg"
          subtitle="Completed"
          icon={Package}
        />
      </StatsGrid>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <RecentActivity activities={activities} />

        {/* Quick welcome summary card */}
        <div className="bg-surface border border-border-custom rounded-2xl p-6 shadow-sm flex flex-col justify-between text-left mt-8">
          <div>
            <h3 className="text-lg font-bold text-text-primary mb-2">
              Textile Waste Intelligence
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Use the sidebar to log new waste items under the <strong>Inventory</strong> section or run real-time material classification scans using the <strong>AI Fabric Analysis</strong> tool.
            </p>
          </div>
          <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs text-text-secondary">
            Need pickup support? Ensure all batches are marked as "Pending" in the inventory.
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ManufacturerDashboard;