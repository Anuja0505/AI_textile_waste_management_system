import { Truck, ClipboardList, Layers, Activity } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import DashboardCard from "@/components/dashboard/DashboardCard";
import StatsGrid from "@/components/dashboard/StatsGrid";
import SectionHeader from "@/components/dashboard/SectionHeader";
import RecentActivity from "@/components/dashboard/RecentActivity";

const activities = [
  {
    title: "Accepted pickup request #1024 from ABC Textiles",
    time: "15 minutes ago",
  },
  {
    title: "Sorted 320kg Cotton Waste into High-Quality grade",
    time: "3 hours ago",
  },
  {
    title: "Dispatched recycled polyester yarn batch #902",
    time: "Yesterday",
  },
];

function RecyclerDashboard() {
  return (
    <DashboardLayout>
      <SectionHeader
        title="Recycler Dashboard"
        subtitle="Track textile waste collections, manage processing batches, and review recycling efficiency."
      />

      <StatsGrid>
        <DashboardCard
          title="Materials Collected"
          value="3,240 kg"
          subtitle="This month"
          icon={Truck}
        />
        <DashboardCard
          title="Pending Pickups"
          value="4 requests"
          subtitle="Awaiting dispatch"
          icon={ClipboardList}
        />
        <DashboardCard
          title="Processed Materials"
          value="2,150 kg"
          subtitle="Sorted & Cleaned"
          icon={Layers}
        />
        <DashboardCard
          title="Recycling Yield"
          value="94.2%"
          subtitle="Process efficiency"
          icon={Activity}
        />
      </StatsGrid>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <RecentActivity activities={activities} />

        {/* Quick welcome summary card */}
        <div className="bg-surface border border-border-custom rounded-2xl p-6 shadow-sm flex flex-col justify-between text-left mt-8">
          <div>
            <h3 className="text-lg font-bold text-text-primary mb-2">
              Recycling Intelligence
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Access new incoming waste batches under the <strong>Collections</strong> sidebar option, and track the sorting/cleaning stages within the <strong>Processing</strong> status board.
            </p>
          </div>
          <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs text-text-secondary">
            Make sure to download and sign the sustainability reports once a batch processing cycle completes.
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default RecyclerDashboard;