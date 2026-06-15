import React from "react";
import { useRole } from "@/context/RoleContext";
import { Link } from "react-router-dom";
import StatCard from "@/components/shared/StatCard";
import GlassCard from "@/components/shared/GlassCard";
import StatusBadge from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  FileText,
  CalendarCheck,
  Clock,
  ArrowRight,
  Pencil,
  AlertTriangle,
} from "lucide-react";

const MOCK_ASSIGNMENTS = [
  {
    id: "1",
    week: 7,
    title: "Transformational Leadership Styles",
    type: "blog",
    due: "Oct 18",
    status: "not_submitted",
  },
  {
    id: "2",
    week: 7,
    title: "Week 7 Reflection Sheet",
    type: "paperwork",
    due: "Oct 18",
    status: "submitted",
  },
  {
    id: "3",
    week: 8,
    title: "Ethical Decision Making",
    type: "blog",
    due: "Oct 25",
    status: "not_submitted",
  },
  {
    id: "4",
    week: 8,
    title: "Week 8 Reflection Sheet",
    type: "paperwork",
    due: "Oct 25",
    status: "not_submitted",
  },
];

export default function StudentDashboard() {
  const { user } = useRole();

  return (
    <div className="space-y-6 max-w-6xl">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl md:text-3xl font-display font-bold text-primary">
          Welcome back, {user?.name?.split(" ")[0]}
        </h1>
        <p className="text-muted-foreground mt-1">
          {user?.course_name} · Week 7
        </p>
      </motion.div>

      {/* CTA Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <GlassCard className="bg-primary/5 border border-primary/10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <Pencil className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">
                  Submit this week's blog
                </p>
                <p className="text-sm text-muted-foreground">
                  Week 7: Transformational Leadership Styles · Due Oct 18
                </p>
              </div>
            </div>
            <Link to="/editor/new?type=blog&week=7">
              <Button className="bg-primary hover:bg-primary/90">
                Write Now <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </GlassCard>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Present"
          value="12"
          subtitle="out of 14 sessions"
          icon={CalendarCheck}
        />
        <StatCard
          title="Absent"
          value="1"
          subtitle="1 excused, 0 unexcused"
          icon={Clock}
        />
        <StatCard
          title="Late"
          value="1"
          subtitle="across all sessions"
          icon={AlertTriangle}
        />
      </div>

      {/* Upcoming Assignments */}
      <GlassCard hover={false}>
        <h2 className="text-lg font-display font-semibold text-foreground mb-4">
          Upcoming Assignments
        </h2>
        <div className="space-y-3">
          {MOCK_ASSIGNMENTS.map((a, i) => (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.05 }}
              className="flex items-center justify-between p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/5">
                  {a.type === "blog" ? (
                    <FileText className="w-4 h-4 text-primary" />
                  ) : (
                    <Clock className="w-4 h-4 text-secondary" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {a.title}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Week {a.week} · Due {a.due} ·{" "}
                    {a.type === "blog" ? "Blog" : "Paperwork"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={a.status} />
                {a.status === "not_submitted" && (
                  <Link to={`/editor/new?type=${a.type}&week=${a.week}`}>
                    <Button size="sm" variant="outline" className="text-xs">
                      Write
                    </Button>
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
