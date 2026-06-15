import React, { useState } from "react";
import { Link } from "react-router-dom";
import GlassCard from "@/components/shared/GlassCard";
import StatusBadge from "@/components/shared/StatusBadge";
import WeekSelector from "@/components/shared/WeekSelector";
import EmptyState from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Clipboard, Pencil, Plus, History } from "lucide-react";

const MOCK_PAPERWORK = [
  {
    id: "p1",
    week: 7,
    title: "Week 7 Reflection Sheet",
    status: "submitted",
    version: 1,
  },
  {
    id: "p2",
    week: 6,
    title: "Week 6 Reflection Sheet",
    status: "submitted",
    version: 1,
  },
  {
    id: "p3",
    week: 5,
    title: "Week 5 Reflection Sheet",
    status: "submitted",
    version: 2,
  },
  {
    id: "p4",
    week: 4,
    title: "Week 4 Reflection Sheet",
    status: "not_submitted",
    version: 0,
  },
];

export default function Paperwork() {
  const [selectedWeek, setSelectedWeek] = useState(0);
  const filtered =
    selectedWeek === 0
      ? MOCK_PAPERWORK
      : MOCK_PAPERWORK.filter((p) => p.week === selectedWeek);

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary">
            Paperwork
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Weekly reflection sheets and documents
          </p>
        </div>
        <div className="flex items-center gap-3">
          <WeekSelector value={selectedWeek} onChange={setSelectedWeek} />
          <Link to="/editor/new?type=paperwork">
            <Button className="bg-primary hover:bg-primary/90" size="sm">
              <Plus className="w-4 h-4 mr-1" /> New
            </Button>
          </Link>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Clipboard}
          title="No paperwork"
          description="No paperwork found for this week."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <GlassCard className="p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-secondary/10">
                      <Clipboard className="w-4 h-4 text-secondary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">
                        {item.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-muted-foreground">
                          Week {item.week}
                        </span>
                        <StatusBadge status={item.status} />
                        {item.version > 0 && (
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <History className="w-3 h-3" /> v{item.version}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <Link to={`/editor/${item.id}?type=paperwork`}>
                    <Button size="sm" variant="outline" className="text-xs">
                      <Pencil className="w-3 h-3 mr-1" />
                      {item.status === "not_submitted" ? "Write" : "Edit"}
                    </Button>
                  </Link>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
