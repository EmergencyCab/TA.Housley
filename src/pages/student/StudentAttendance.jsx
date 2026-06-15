import React from "react";
import GlassCard from "@/components/shared/GlassCard";
import StatCard from "@/components/shared/StatCard";
import StatusBadge from "@/components/shared/StatusBadge";
import { motion } from "framer-motion";
import { CalendarCheck, Clock, AlertTriangle, XCircle } from "lucide-react";

const MOCK_ATTENDANCE = [
  { week: 1, date: "Aug 28", status: "present" },
  { week: 2, date: "Sep 4", status: "present" },
  { week: 3, date: "Sep 11", status: "present" },
  { week: 4, date: "Sep 18", status: "late", reason: null },
  { week: 5, date: "Sep 25", status: "present" },
  {
    week: 6,
    date: "Oct 2",
    status: "absent_excused",
    reason: "Medical appointment",
  },
  { week: 7, date: "Oct 9", status: "present" },
  { week: 8, date: "Oct 16", status: "present" },
  { week: 9, date: "Oct 23", status: "present" },
  { week: 10, date: "Oct 30", status: "present" },
  { week: 11, date: "Nov 6", status: "present" },
  { week: 12, date: "Nov 13", status: "present" },
];

export default function StudentAttendance() {
  const present = MOCK_ATTENDANCE.filter((a) => a.status === "present").length;
  const late = MOCK_ATTENDANCE.filter((a) => a.status === "late").length;
  const excused = MOCK_ATTENDANCE.filter(
    (a) => a.status === "absent_excused"
  ).length;
  const unexcused = MOCK_ATTENDANCE.filter(
    (a) => a.status === "absent_unexcused"
  ).length;

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-display font-bold text-primary">
          Attendance
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Your attendance record across all sessions
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <StatCard title="Present" value={present} icon={CalendarCheck} />
        <StatCard title="Late" value={late} icon={Clock} />
        <StatCard title="Excused" value={excused} icon={AlertTriangle} />
        <StatCard title="Unexcused" value={unexcused} icon={XCircle} />
      </div>

      {unexcused >= 3 && (
        <GlassCard hover={false} className="bg-red-50 border border-red-200">
          <div className="flex items-center gap-3">
            <XCircle className="w-5 h-5 text-red-500" />
            <div>
              <p className="font-semibold text-red-700">At Risk</p>
              <p className="text-sm text-red-600">
                You have {unexcused} unexcused absences. Please contact your TA.
              </p>
            </div>
          </div>
        </GlassCard>
      )}

      {unexcused >= 2 && unexcused < 3 && (
        <GlassCard
          hover={false}
          className="bg-amber-50 border border-amber-200"
        >
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <div>
              <p className="font-semibold text-amber-700">Warning</p>
              <p className="text-sm text-amber-600">
                You have {unexcused} unexcused absences. One more will place you
                at risk.
              </p>
            </div>
          </div>
        </GlassCard>
      )}

      <GlassCard hover={false}>
        <h2 className="text-lg font-display font-semibold mb-4">
          Session History
        </h2>
        <div className="space-y-2">
          {MOCK_ATTENDANCE.map((a, i) => (
            <motion.div
              key={a.week}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              className="flex items-center justify-between p-3 rounded-xl bg-muted/30"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-mono text-muted-foreground w-16">
                  Wk {a.week}
                </span>
                <span className="text-sm text-foreground">{a.date}</span>
              </div>
              <div className="flex items-center gap-2">
                {a.reason && (
                  <span className="text-xs text-muted-foreground hidden sm:inline">
                    {a.reason}
                  </span>
                )}
                <StatusBadge status={a.status} />
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
