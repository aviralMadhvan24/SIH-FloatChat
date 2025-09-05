import { Link, NavLink, useLocation } from "react-router-dom";
import { Waves, HelpCircle, User, LayoutGrid } from "lucide-react";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ring-offset-background ${
    isActive
      ? "bg-accent text-accent-foreground"
      : "text-foreground/80 hover:bg-secondary hover:text-foreground"
  }`;

export default function Header() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="h-9 w-9 grid place-items-center rounded-lg bg-primary text-primary-foreground shadow-sm">
            <Waves className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold tracking-tight group-hover:text-primary transition-colors">
            FloatChat
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <NavLink to="/" className={navLinkClass} aria-current={location.pathname === "/" ? "page" : undefined}>
            <svg aria-hidden className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12l2-2 4 4 8-8 4 4"/></svg>
            Chat
          </NavLink>
          <NavLink to="/dashboard" className={navLinkClass}>
            <LayoutGrid className="h-4 w-4" /> Dashboard
          </NavLink>
          <NavLink to="/verification" className={navLinkClass}>
            <svg aria-hidden className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-8"/><path d="M20 7V3"/><rect x="3" y="3" width="14" height="18" rx="2"/><path d="M7 7h6"/><path d="M7 11h6"/><path d="M7 15h2"/></svg>
            Verification
          </NavLink>
          <NavLink to="/help" className={navLinkClass}>
            <HelpCircle className="h-4 w-4" /> Help
          </NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-xs text-foreground/70">Powered by MoES</span>
          <NavLink to="/profile" className={({ isActive }) =>
            `inline-flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ring-offset-background ${
              isActive ? "bg-accent text-accent-foreground" : "hover:bg-secondary"
            }`
          } aria-label="Profile">
            <User className="h-4 w-4" /> <span className="hidden sm:inline">Profile</span>
          </NavLink>
        </div>
      </div>
    </header>
  );
}
