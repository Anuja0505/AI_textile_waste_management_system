import { Clock } from "lucide-react";

function RecentActivity({ activities = [] }) {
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
        Recent Activity
      </h2>

      <div className="space-y-5">

        {activities.length === 0 ? (
          <p className="text-text-secondary">
            No recent activity available.
          </p>
        ) : (
          activities.map((activity, index) => (
            <div
              key={index}
              className="flex items-start gap-4"
            >
              <div
                className="
                  p-2
                  rounded-full
                  bg-slate-100
                "
              >
                <Clock
                  size={18}
                  className="text-primary"
                />
              </div>

              <div>

                <p className="font-semibold text-text-primary text-sm">
                  {activity.title}
                </p>

                <p className="text-xs text-text-secondary mt-1 font-medium">
                  {activity.time}
                </p>

              </div>

            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default RecentActivity;