import React from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const variants = {
  present: "bg-emerald-100 text-emerald-700 border-emerald-200",
  absent_excused: "bg-amber-100 text-amber-700 border-amber-200",
  absent_unexcused: "bg-red-100 text-red-700 border-red-200",
  late: "bg-orange-100 text-orange-700 border-orange-200",
  submitted: "bg-emerald-100 text-emerald-700 border-emerald-200",
  draft: "bg-slate-100 text-slate-600 border-slate-200",
  not_submitted: "bg-red-50 text-red-600 border-red-200",
  revision_requested: "bg-amber-100 text-amber-700 border-amber-200",
  met: "bg-emerald-100 text-emerald-700 border-emerald-200",
  not_met: "bg-red-50 text-red-600 border-red-200",
  pending: "bg-amber-100 text-amber-700 border-amber-200",
  approved: "bg-emerald-100 text-emerald-700 border-emerald-200",
  rejected: "bg-red-100 text-red-700 border-red-200",
  warning: "bg-amber-100 text-amber-700 border-amber-200",
  at_risk: "bg-red-100 text-red-700 border-red-200",
  active: "bg-emerald-100 text-emerald-700 border-emerald-200",
};

const labels = {
  present: "Present",
  absent_excused: "Excused",
  absent_unexcused: "Unexcused",
  late: "Late",
  submitted: "Submitted",
  draft: "Draft",
  not_submitted: "Not Submitted",
  revision_requested: "Revision",
  met: "Met ✓",
  not_met: "Not Met ✗",
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
  warning: "Warning",
  at_risk: "At Risk",
  active: "Active",
};

export default function StatusBadge({ status, label, className }) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "text-xs font-medium",
        variants[status] || "bg-muted text-muted-foreground",
        className
      )}
    >
      {label || labels[status] || status}
    </Badge>
  );
}
