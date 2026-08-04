import {
  UserPlus,
  FileText,
  Brain,
  Package,
} from "lucide-react";

function QuickActions() {
  const actions = [
    {
      title: "Add User",
      icon: UserPlus,
    },
    {
      title: "Generate Report",
      icon: FileText,
    },
    {
      title: "AI Detection",
      icon: Brain,
    },
    {
      title: "Inventory",
      icon: Package,
    },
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
      <h2 className="text-lg font-bold text-text-primary mb-6">
        Quick Actions
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-2 gap-4">

        {actions.map((action) => (
          <button
            key={action.title}
            className="
              border
              border-border-custom
              rounded-2xl
              p-5
              bg-white
              hover:bg-slate-50
              hover:border-primary/20
              hover:shadow-sm
              hover:scale-[1.02]
              active:scale-[0.98]
              transition-all
              duration-200
              flex
              flex-col
              items-center
              justify-center
              gap-3
              cursor-pointer
            "
          >
            <action.icon
              size={24}
              className="text-primary"
            />

            <span className="text-xs font-semibold text-text-primary text-center leading-tight">
              {action.title}
            </span>
          </button>
        ))}

      </div>
    </div>
  );
}

export default QuickActions;