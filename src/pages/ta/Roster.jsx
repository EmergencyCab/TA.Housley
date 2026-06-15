import React from "react";
import GlassCard from "@/components/shared/GlassCard";
import StatusBadge from "@/components/shared/StatusBadge";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const ROSTER = [
  {
    id: "1",
    name: "Alex Johnson",
    email: "alex@uni.edu",
    present: 12,
    late: 1,
    excused: 1,
    unexcused: 0,
    flag: null,
  },
  {
    id: "2",
    name: "Morgan Lee",
    email: "morgan@uni.edu",
    present: 13,
    late: 0,
    excused: 1,
    unexcused: 0,
    flag: null,
  },
  {
    id: "3",
    name: "Casey Kim",
    email: "casey@uni.edu",
    present: 10,
    late: 2,
    excused: 1,
    unexcused: 1,
    flag: null,
  },
  {
    id: "4",
    name: "Jordan Patel",
    email: "jordan@uni.edu",
    present: 9,
    late: 1,
    excused: 2,
    unexcused: 2,
    flag: "warning",
  },
  {
    id: "5",
    name: "Riley Chen",
    email: "riley@uni.edu",
    present: 11,
    late: 0,
    excused: 2,
    unexcused: 1,
    flag: null,
  },
  {
    id: "6",
    name: "Taylor Wright",
    email: "taylor@uni.edu",
    present: 13,
    late: 1,
    excused: 0,
    unexcused: 0,
    flag: null,
  },
  {
    id: "7",
    name: "Sam Martinez",
    email: "sam@uni.edu",
    present: 8,
    late: 1,
    excused: 1,
    unexcused: 4,
    flag: "at_risk",
  },
  {
    id: "8",
    name: "Quinn Brooks",
    email: "quinn@uni.edu",
    present: 7,
    late: 2,
    excused: 2,
    unexcused: 3,
    flag: "at_risk",
  },
];

export default function Roster() {
  const [search, setSearch] = React.useState("");
  const filtered = ROSTER.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary">
            Roster
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {ROSTER.length} students enrolled
          </p>
        </div>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search students..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 glass-card border-0 w-60"
          />
        </div>
      </div>

      <GlassCard hover={false} className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left text-xs font-medium text-muted-foreground p-4">
                  Student
                </th>
                <th className="text-center text-xs font-medium text-muted-foreground p-4">
                  Present
                </th>
                <th className="text-center text-xs font-medium text-muted-foreground p-4">
                  Late
                </th>
                <th className="text-center text-xs font-medium text-muted-foreground p-4">
                  Excused
                </th>
                <th className="text-center text-xs font-medium text-muted-foreground p-4">
                  Unexcused
                </th>
                <th className="text-center text-xs font-medium text-muted-foreground p-4">
                  Flag
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s, i) => (
                <motion.tr
                  key={s.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b border-border/30 last:border-0 hover:bg-muted/20 transition-colors"
                >
                  <td className="p-4">
                    <p className="text-sm font-medium text-foreground">
                      {s.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{s.email}</p>
                  </td>
                  <td className="p-4 text-center text-sm font-medium text-emerald-600">
                    {s.present}
                  </td>
                  <td className="p-4 text-center text-sm text-orange-600">
                    {s.late}
                  </td>
                  <td className="p-4 text-center text-sm text-amber-600">
                    {s.excused}
                  </td>
                  <td className="p-4 text-center text-sm text-red-600">
                    {s.unexcused}
                  </td>
                  <td className="p-4 text-center">
                    {s.flag && <StatusBadge status={s.flag} />}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}
