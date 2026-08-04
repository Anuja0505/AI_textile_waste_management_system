import { Leaf, Droplets, Globe, Scale } from "lucide-react";
import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import DashboardLayout from "@/components/layout/DashboardLayout";
import SectionHeader from "@/components/dashboard/SectionHeader";
import DashboardCard from "@/components/dashboard/DashboardCard";
import StatsGrid from "@/components/dashboard/StatsGrid";

const fabricData = [
  { name: "Cotton", value: 4200 },
  { name: "Denim", value: 2800 },
  { name: "Polyester", value: 1450 },
  { name: "Silk", value: 820 },
];

const co2Data = [
  { month: "Jan", offset: 5.2 },
  { month: "Feb", offset: 12.4 },
  { month: "Mar", offset: 22.1 },
  { month: "Apr", offset: 30.5 },
  { month: "May", offset: 39.8 },
  { month: "Jun", offset: 48.2 },
];

function Analytics() {
  return (
    <DashboardLayout>
      <SectionHeader
        title="Sustainability Analytics"
        subtitle="Real-time monitoring of textile waste diversion, carbon footprint reduction, and resource conservation."
      />

      <StatsGrid>
        <DashboardCard
          title="CO2 Offset"
          value="48.2 Tons"
          subtitle="Cumulative savings"
          icon={Leaf}
        />
        <DashboardCard
          title="Landfill Diversion"
          value="94.8%"
          subtitle="Process yield"
          icon={Globe}
        />
        <DashboardCard
          title="Total Reprocessed"
          value="124,500 kg"
          subtitle="Raw weight log"
          icon={Scale}
        />
        <DashboardCard
          title="Water Conserved"
          value="142,000 L"
          subtitle="Process loop"
          icon={Droplets}
        />
      </StatsGrid>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8 text-left">
        {/* Fabric Breakdown Bar Chart */}
        <div className="bg-surface border border-border-custom rounded-2xl p-6 shadow-sm">
          <h3 className="text-base font-bold text-text-primary mb-6">
            Fabric Collection Breakdown (kg)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={fabricData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px' }} />
              <Bar dataKey="value" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* CO2 Area Chart */}
        <div className="bg-surface border border-border-custom rounded-2xl p-6 shadow-sm">
          <h3 className="text-base font-bold text-text-primary mb-6">
            CO2 Savings Progression (Tons)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={co2Data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px' }} />
              <defs>
                <linearGradient id="colorOffset" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="offset" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorOffset)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sustainability Summary Insight Card */}
      <div className="bg-surface border border-border-custom rounded-2xl p-6 shadow-sm mt-6 text-left bg-white">
        <h3 className="text-lg font-bold text-text-primary mb-2">
          Weekly Environmental Audit Summary
        </h3>
        <p className="text-sm text-text-secondary leading-relaxed">
          Throughput volumes have increased by <strong>14.5%</strong> over the past 30 days, driven primarily by cotton scrap collection from manufacturer batches. The current diversion efficiency rate of <strong>94.8%</strong> exceeds the platform benchmark of 90.0%, indicating highly efficient recycler sorting operations.
        </p>
      </div>
    </DashboardLayout>
  );
}

export default Analytics;