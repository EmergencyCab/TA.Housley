import React from "react";
import GlassCard from "./GlassCard";
import { cn } from "@/lib/utils";

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendUp,
  className,
}) {
  return (
    <GlassCard className={cn("relative overflow-hidden", className)}>
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold text-foreground font-display">
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        {Icon && (
          <div className="p-2.5 rounded-xl bg-primary/10">
            <Icon className="w-5 h-5 text-primary" />
          </div>
        )}
      </div>
      {trend && (
        <div
          className={cn(
            "flex items-center gap-1 mt-3 text-xs font-medium",
            trendUp ? "text-emerald-600" : "text-red-500"
          )}
        >
          <span>{trend}</span>
        </div>
      )}
    </GlassCard>
  );
}
