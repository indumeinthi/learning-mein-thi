import { Link, NavLink, Routes, Route } from "react-router";
import DeclarativeModeHome from "./DeclarativeModeHome";
import DeclarativeModeAbout from "./DeclarativeModeAbout";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    "group relative inline-flex items-center gap-2 rounded-md px-3 py-1",
    isActive ? "bg-gray-200/10" : "hover:bg-gray-500/10",
    ].join(" ");


function Menu() {
  return (
    <nav className="flex flex-col items-start gap-2 p-4">
      <Link
        to="/home"
        className="group relative inline-flex items-center gap-2 rounded-md px-3 py-1 hover:bg-gray-500/10"
      >
        <span>Home</span>
        <span
          role="tooltip"
          className="pointer-events-none rounded border border-slate-600/60 bg-slate-900/95 px-2 py-0.5 text-xs tracking-normal text-slate-300 opacity-0 transition-opacity group-hover:opacity-100"
        >
          Link: no isActive state
        </span>
      </Link>

      <NavLink to="/about" className={navLinkClass}>
        {({ isActive }) => (
          <>
            <span>About</span>
            <span
              role="status"
              aria-live="polite"
              className="rounded border border-slate-500/60 bg-slate-900/95 px-2 py-0.5 text-xs tracking-normal text-slate-200"
            >
              {isActive ? "isActive: true (current route)" : "isActive: false"}
            </span>
            <span
              role="tooltip"
              className="pointer-events-none absolute top-full left-3 z-10 mt-1 whitespace-nowrap rounded border border-cyan-500/40 bg-slate-950 px-2 py-1 text-xs text-slate-200 opacity-0 shadow-lg transition-opacity group-hover:opacity-100"
            >
              {isActive
                ? "NavLink matched active URL"
                : "NavLink inactive; click to activate"}
            </span>
          </>
        )}
      </NavLink>
    </nav>
  );
}

export default function DeclarativeMode() {
    return (
        <div>
            <h1>Declarative Routing</h1>
            <Routes>
                <Route path="/" element={<Menu />} />
                <Route path="/home" element={<DeclarativeModeHome />} />
                <Route path="/about" element={<DeclarativeModeAbout />} />
            </Routes>
        </div>
    );
}
