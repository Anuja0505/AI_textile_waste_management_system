function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">

      <div
        className="
            w-12
            h-12
            rounded-full
            border-4
            border-slate-100
            border-t-primary
            animate-spin
        "
      />

      <p className="mt-5 text-base font-bold text-text-primary">
        Analyzing Fabric...
      </p>

      <p className="text-xs text-text-secondary mt-1">
        AI model is generating your report.
      </p>

    </div>
  );
}

export default LoadingSpinner;