import React from "react";
import { useRole } from "@/context/RoleContext";
import { Link, useLocation } from "react-router-dom";
import Logo from "../shared/Logo";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FileText,
  Clipboard,
  CalendarCheck,
  User,
  Users,
  BookOpen,
  ShieldCheck,
  ChevronLeft,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV_ITEMS = {
  student: [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "My Blog", path: "/blog", icon: FileText },
    { label: "Paperwork", path: "/paperwork", icon: Clipboard },
    { label: "Attendance", path: "/attendance", icon: CalendarCheck },
    { label: "Profile", path: "/profile", icon: User },
  ],
  ta: [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "Attendance", path: "/ta/attendance", icon: CalendarCheck },
    { label: "Submissions", path: "/ta/submissions", icon: FileText },
    { label: "Roster", path: "/ta/roster", icon: Users },
    { label: "People", path: "/ta/people", icon: ShieldCheck },
    { label: "Profile", path: "/profile", icon: User },
  ],
  professor: [
    { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { label: "Attendance", path: "/ta/attendance", icon: CalendarCheck },
    { label: "Submissions", path: "/ta/submissions", icon: FileText },
    { label: "Roster", path: "/ta/roster", icon: Users },
    { label: "People", path: "/ta/people", icon: ShieldCheck },
    { label: "Profile", path: "/profile", icon: User },
  ],
  admin: [
    { label: "Courses", path: "/admin/courses", icon: BookOpen },
    { label: "People", path: "/admin/people", icon: Users },
    { label: "Approvals", path: "/admin/approvals", icon: ShieldCheck },
    { label: "Profile", path: "/profile", icon: User },
  ],
};

export default function Sidebar({ collapsed, onToggle }) {
  const { currentRole, user, logout } = useRole();
  const location = useLocation();
  const items = NAV_ITEMS[currentRole] || [];

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-full z-40 flex flex-col transition-all duration-300 glass-panel-dark",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="p-4 flex items-center justify-between border-b border-white/10">
        {!collapsed && <Logo size="sm" showText={true} />}
        {collapsed && <Logo size="sm" showText={false} />}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className="text-primary-foreground/70 hover:text-primary-foreground hover:bg-white/10 shrink-0"
        >
          <ChevronLeft
            className={cn(
              "w-4 h-4 transition-transform",
              collapsed && "rotate-180"
            )}
          />
        </Button>
      </div>

      {/* Role indicator */}
      {!collapsed && user && (
        <div className="px-4 py-3 border-b border-white/10">
          <p className="text-xs uppercase tracking-wider text-primary-foreground/50">
            {currentRole === "ta"
              ? "Teaching Assistant"
              : currentRole.charAt(0).toUpperCase() + currentRole.slice(1)}
          </p>
          {user.course_name && (
            <p className="text-xs text-secondary mt-0.5 truncate">
              {user.course_name}
            </p>
          )}
        </div>
      )}

      {/* Nav items */}
      <nav className="flex-1 py-3 px-2 space-y-1 overflow-y-auto">
        {items.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-white/15 text-primary-foreground shadow-sm"
                  : "text-primary-foreground/60 hover:text-primary-foreground hover:bg-white/10"
              )}
            >
              <item.icon
                className={cn("w-5 h-5 shrink-0", isActive && "text-secondary")}
              />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-white/10">
        <button
          onClick={logout}
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm w-full",
            "text-primary-foreground/50 hover:text-primary-foreground hover:bg-white/10 transition-colors"
          )}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!collapsed && <span>Log Out</span>}
        </button>
      </div>
    </aside>
  );
}
