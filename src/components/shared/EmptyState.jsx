import React from "react";
import GlassCard from "./GlassCard";

export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <GlassCard
      hover={false}
      className="flex flex-col items-center justify-center py-16 text-center"
    >
      {Icon && (
        <div className="p-4 rounded-2xl bg-primary/5 mb-4">
          <Icon className="w-10 h-10 text-primary/40" />
        </div>
      )}
      <h3 className="text-lg font-semibold text-foreground mb-1">{title}</h3>
      {description && (
        <p className="text-sm text-muted-foreground max-w-sm">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </GlassCard>
  );
}
