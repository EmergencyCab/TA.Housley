import React from "react";
import { useRole } from "@/context/RoleContext";
import { useLocation } from "react-router-dom";
import { Bell, Menu, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";

const BREADCRUMBS = {
  "/dashboard": "Dashboard",
  "/blog": "My Blog",
  "/paperwork": "Paperwork",
  "/attendance": "Attendance",
  "/profile": "Profile",
  "/ta/attendance": "Roll Call",
  "/ta/submissions": "Submissions",
  "/ta/roster": "Roster",
  "/ta/people": "People",
  "/admin/courses": "Courses",
  "/admin/people": "People",
  "/admin/approvals": "Pending Approvals",
  "/editor": "Blog Editor",
};

export default function TopBar({ onMenuToggle }) {
  const { user, currentRole, switchRole } = useRole();
  const location = useLocation();

  const breadcrumb = BREADCRUMBS[location.pathname] || "Dashboard";
  const initials =
    user?.name
      ?.split(" ")
      .map((n) => n[0])
      .join("") || "?";

  return (
    <header className="h-16 glass-panel border-b flex items-center justify-between px-4 md:px-6 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={onMenuToggle}
        >
          <Menu className="w-5 h-5" />
        </Button>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">TA.Housley</span>
          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/50" />
          <span className="font-medium text-foreground">{breadcrumb}</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Role switcher for demo */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="text-xs glass-card border-0 hidden sm:flex"
            >
              Demo: {currentRole}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel className="text-xs text-muted-foreground">
              Switch Demo Role
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {["student", "ta", "professor", "admin"].map((r) => (
              <DropdownMenuItem
                key={r}
                onClick={() => switchRole(r)}
                className="text-sm capitalize"
              >
                {r === "ta" ? "Teaching Assistant" : r}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-destructive" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Avatar className="h-8 w-8 cursor-pointer ring-2 ring-primary/20">
              <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
                {initials}
              </AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>
              <p className="font-medium">{user?.name}</p>
              <p className="text-xs text-muted-foreground">{user?.email}</p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
