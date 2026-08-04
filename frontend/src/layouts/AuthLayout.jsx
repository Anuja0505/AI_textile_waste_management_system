import { Recycle } from "lucide-react";

function AuthLayout({ children }) {
  return (
    <div className="min-h-screen relative flex items-center justify-center px-4 py-16 bg-slate-50 overflow-hidden font-sans">
      {/* Decorative blurred background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[450px] h-[450px] rounded-full bg-emerald-200/30 blur-[100px] animate-pulse duration-10000" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[450px] h-[450px] rounded-full bg-teal-200/30 blur-[100px] animate-pulse duration-[8000ms]" />
      <div className="absolute top-[25%] right-[15%] w-[300px] h-[300px] rounded-full bg-sky-200/20 blur-[90px] animate-pulse duration-[12000ms]" />

      <div className="relative w-full max-w-md z-10">
        {/* Logo and Brand Header */}
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary to-secondary text-white shadow-lg shadow-primary/20 mb-4 transform hover:rotate-12 transition-transform duration-300">
            <Recycle className="w-7 h-7" />
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-600 to-teal-700 bg-clip-text text-transparent">
            AI Textile
          </h1>

          <p className="mt-1.5 text-sm font-medium text-text-secondary">
            Waste Intelligence Platform
          </p>
        </div>

        {/* Card */}
        <div className="p-8 bg-surface/85 backdrop-blur-md rounded-2xl shadow-lg border border-white/60">
          {children}
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;