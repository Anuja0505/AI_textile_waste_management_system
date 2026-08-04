import {
  CheckCircle2,
} from "lucide-react";

function SystemStatus() {

  const status = [
    "MongoDB Connected",
    "Backend Running",
    "AI Service Ready",
    "Storage Healthy",
  ];

  return (
    <div
      className="
        mt-8
        bg-surface
        border
        border-border-custom
        rounded-2xl
        p-6
        shadow-sm
        text-left
      "
    >
      <h2 className="text-lg font-bold text-text-primary mb-5">
        System Status
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        {status.map((item) => (
          <div
            key={item}
            className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success"></span>
            </span>

            <span className="text-sm font-semibold text-text-primary">{item}</span>
          </div>
        ))}

      </div>
    </div>
  );
}

export default SystemStatus;