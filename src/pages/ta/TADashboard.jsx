import React, { useState } from "react";
import { useRole } from "@/context/RoleContext";
import StatCard from "@/components/shared/StatCard";
import GlassCard from "@/components/shared/GlassCard";
import WeekSelector from "@/components/shared/WeekSelector";
import { motion } from "framer-motion";
import {
  Users,
  FileText,
  CalendarCheck,
  AlertTriangle,
  CheckCircle,
  XCircle,
} from "lucide-react";

export default function TADashboard() {
  const { user, currentRole } = useRole();
  const [week, setWeek] = useState(7);

  const roleLabel = currentRole === "professor" ? "Professor" : "TA";

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-primary">
            {roleLabel} Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">{user?.course_name}</p>
        </div>
        <WeekSelector value={week} onChange={setWeek} />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0 }}
        >
          <StatCard
            title="Total Students"
            value="16"
            subtitle="In Leadership Seminar A"
            icon={Users}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <StatCard
            title={`Week ${week} Blogs`}
            value="14/16"
            subtitle="submitted"
            icon={FileText}
            trend="11/16 met comment req"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <StatCard
            title="Attendance"
            value="✓ Taken"
            subtitle={`Week ${week} session`}
            icon={CalendarCheck}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <StatCard
            title="At-Risk Students"
            value="2"
            subtitle="3+ unexcused absences"
            icon={AlertTriangle}
          />
        </motion.div>
      </div>

      {/* Blog Completeness Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <GlassCard hover={false}>
          <h3 className="font-display font-semibold text-foreground mb-4">
            Blog Submissions — Week {week}
          </h3>
          <div className="space-y-2">
            {[
              "Alex Johnson",
              "Morgan Lee",
              "Casey Kim",
              "Jordan Patel",
              "Riley Chen",
              "Taylor Wright",
            ].map((name, i) => (
              <div
                key={name}
                className="flex items-center justify-between p-2 rounded-lg bg-muted/30"
              >
                <span className="text-sm text-foreground">{name}</span>
                <div className="flex items-center gap-2">
                  {i < 4 ? (
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                  ) : i === 4 ? (
                    <span className="text-xs text-amber-600">Draft</span>
                  ) : (
                    <XCircle className="w-4 h-4 text-red-400" />
                  )}
                  {i < 3 ? (
                    <span className="text-xs text-emerald-600">Comments ✓</span>
                  ) : (
                    <span className="text-xs text-red-500">Comments ✗</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard hover={false}>
          <h3 className="font-display font-semibold text-foreground mb-4">
            At-Risk Students
          </h3>
          <div className="space-y-3">
            {[
              { name: "Sam Martinez", absences: 3, flag: "at_risk" },
              { name: "Quinn Brooks", absences: 3, flag: "at_risk" },
              { name: "Jordan Patel", absences: 2, flag: "warning" },
            ].map((s) => (
              <div
                key={s.name}
                className="flex items-center justify-between p-3 rounded-xl bg-muted/30"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {s.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {s.absences} unexcused absences
                  </p>
                </div>
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    s.flag === "at_risk"
                      ? "bg-red-100 text-red-700"
                      : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {s.flag === "at_risk" ? "At Risk" : "Warning"}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
