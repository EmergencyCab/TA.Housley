import React, { useState } from "react";
import GlassCard from "@/components/shared/GlassCard";
import WeekSelector from "@/components/shared/WeekSelector";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Clock, AlertTriangle, Save } from "lucide-react";

const STUDENTS = [
  { id: "1", name: "Alex Johnson", status: "present" },
  { id: "2", name: "Morgan Lee", status: "present" },
  { id: "3", name: "Casey Kim", status: "late" },
  { id: "4", name: "Jordan Patel", status: "present" },
  { id: "5", name: "Riley Chen", status: "absent_excused" },
  { id: "6", name: "Taylor Wright", status: "present" },
  { id: "7", name: "Sam Martinez", status: "absent_unexcused" },
  { id: "8", name: "Quinn Brooks", status: "present" },
  { id: "9", name: "Avery Thompson", status: null },
  { id: "10", name: "Drew Campbell", status: null },
];

const REASONS = [
  "Medical",
  "Family emergency",
  "University event",
  "Religious observance",
  "Other",
];

const STATUS_OPTIONS = [
  {
    value: "present",
    label: "Present",
    icon: CheckCircle,
    color: "bg-emerald-500",
  },
  {
    value: "absent_excused",
    label: "Excused",
    icon: AlertTriangle,
    color: "bg-amber-500",
  },
  {
    value: "absent_unexcused",
    label: "Unexcused",
    icon: XCircle,
    color: "bg-red-500",
  },
  { value: "late", label: "Late", icon: Clock, color: "bg-orange-500" },
];

export default function RollCall() {
  const [week, setWeek] = useState(7);
  const [attendance, setAttendance] = useState(
    STUDENTS.reduce(
      (acc, s) => ({ ...acc, [s.id]: { status: s.status, reason: "" } }),
      {}
    )
  );

  const setStatus = (id, status) => {
    setAttendance((prev) => ({ ...prev, [id]: { ...prev[id], status } }));
  };

  const setReason = (id, reason) => {
    setAttendance((prev) => ({ ...prev, [id]: { ...prev[id], reason } }));
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary">
            Roll Call
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Tap to mark attendance
          </p>
        </div>
        <div className="flex items-center gap-3">
          <WeekSelector value={week} onChange={setWeek} />
          <Button className="bg-primary hover:bg-primary/90" size="sm">
            <Save className="w-4 h-4 mr-1" /> Save
          </Button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-3">
        {STATUS_OPTIONS.map((s) => (
          <div
            key={s.value}
            className="flex items-center gap-1.5 text-xs text-muted-foreground"
          >
            <div className={`w-3 h-3 rounded-full ${s.color}`} />
            {s.label}
          </div>
        ))}
      </div>

      <div className="space-y-2">
        {STUDENTS.map((student, i) => {
          const record = attendance[student.id];
          return (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
            >
              <GlassCard className="p-3">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <p className="text-sm font-medium text-foreground flex-1 min-w-0">
                    {student.name}
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {STATUS_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => setStatus(student.id, opt.value)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                          record?.status === opt.value
                            ? `${opt.color} text-white shadow-md`
                            : "bg-muted/50 text-muted-foreground hover:bg-muted"
                        }`}
                      >
                        <opt.icon className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
                {record?.status === "absent_excused" && (
                  <div className="mt-2 pl-0 sm:pl-4">
                    <Select
                      value={record.reason}
                      onValueChange={(v) => setReason(student.id, v)}
                    >
                      <SelectTrigger className="h-8 text-xs w-48 bg-white/50">
                        <SelectValue placeholder="Select reason" />
                      </SelectTrigger>
                      <SelectContent>
                        {REASONS.map((r) => (
                          <SelectItem key={r} value={r} className="text-xs">
                            {r}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
