import { useEffect, useState } from "react";
import { checkHealth } from "../services/api";

export default function Navbar() {
  const [status, setStatus] = useState<"connected" | "offline" | "checking">(
    "checking"
  );

  useEffect(() => {
    checkHealth()
      .then(() => setStatus("connected"))
      .catch(() => setStatus("offline"));
  }, []);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-cyan-900/40 bg-[#0b1120] border border-cyan-900/30 shadow-[0_0_15px_rgba(8,145,178,0.1)] px-6 py-3">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500 text-white font-bold text-sm">
          FS
        </div>
        <h1 className="text-xl font-bold text-slate-200 tracking-tight">
          Shield Matrix
        </h1>
      </div>

      {/* Status */}
      <div className="flex items-center gap-2 text-sm">
        <span
          className={`inline-block h-2.5 w-2.5 rounded-full ${
            status === "connected"
              ? "bg-emerald-500"
              : status === "offline"
              ? "bg-red-400"
              : "bg-amber-400 animate-pulse"
          }`}
        />
        <span className="text-slate-500">
          {status === "connected"
            ? "Backend Connected"
            : status === "offline"
            ? "Backend Offline"
            : "Checking…"}
        </span>
      </div>
    </header>
  );
}
