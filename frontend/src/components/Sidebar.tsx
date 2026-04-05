import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard", icon: "📊" },
  { to: "/investigations", label: "Investigations", icon: "🔍" },
  { to: "/reports", label: "Reports", icon: "📄" },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex w-56 flex-col border-r border-cyan-900/40 bg-[#050b14] p-4">
      <nav className="flex flex-col gap-1 mt-2">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-cyan-950 text-cyan-600"
                  : "text-slate-400 hover:bg-[#0f172a] hover:text-cyan-300 font-medium tracking-wide"
              }`
            }
          >
            <span className="text-base">{l.icon}</span>
            {l.label}
          </NavLink>
        ))}
      </nav>

      {/* Bottom info */}
      <div className="mt-auto pt-6 border-t border-cyan-900/40">
        <p className="text-xs text-gray-400 leading-relaxed">
          Shield Matrix v1.0
          <br />
          Financial Crime Detection
        </p>
      </div>
    </aside>
  );
}
