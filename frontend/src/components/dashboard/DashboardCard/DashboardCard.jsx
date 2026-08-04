function DashboardCard({
  title,
  value,
  subtitle,
  icon: Icon,
}) {
  return (
    <div
      className="
        bg-surface
        border
        border-border-custom
        rounded-2xl
        p-6
        shadow-sm
        hover:shadow-md
        hover:-translate-y-0.5
        transition-all
        duration-300
        text-left
      "
    >
      <div className="flex items-start justify-between">

        <div>

          <p className="text-sm font-semibold text-text-secondary tracking-wide uppercase">
            {title}
          </p>

          <h2 className="text-2xl md:text-3xl font-extrabold text-text-primary mt-2 tracking-tight">
            {value}
          </h2>

          {subtitle && (
            <p className="text-xs text-text-secondary mt-1.5 font-medium">
              {subtitle}
            </p>
          )}

        </div>

        {Icon && (
          <div
            className="
              w-12
              h-12
              rounded-xl
              flex
              items-center
              justify-center
              bg-primary/5
              border
              border-primary/10
              text-primary
            "
          >
            <Icon size={24} />
          </div>
        )}

      </div>
    </div>
  );
}

export default DashboardCard;