function SectionHeader({
  title,
  subtitle,
  action,
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 text-left">

      <div>

        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-text-primary">
          {title}
        </h1>

        {subtitle && (
          <p className="text-sm text-text-secondary mt-1.5">
            {subtitle}
          </p>
        )}

      </div>

      {action && (
        <div className="flex shrink-0">
          {action}
        </div>
      )}

    </div>
  );
}

export default SectionHeader;