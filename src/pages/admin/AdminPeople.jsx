import React, { useState } from "react";
import GlassCard from "@/components/shared/GlassCard";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion } from "framer-motion";
import { Search, Shield } from "lucide-react";

const MOCK_USERS = [
  {
    id: "1",
    name: "Dr. Sarah Chen",
    email: "chen@uni.edu",
    role: "professor",
    course: "Leadership Seminar A",
  },
  {
    id: "2",
    name: "Dr. Marcus Hall",
    email: "hall@uni.edu",
    role: "professor",
    course: "Leadership Seminar B",
  },
  {
    id: "3",
    name: "Jamie Rivera",
    email: "jamie@uni.edu",
    role: "ta",
    course: "Leadership Seminar A",
  },
  {
    id: "4",
    name: "Pat Nguyen",
    email: "pat@uni.edu",
    role: "ta",
    course: "Leadership Seminar A",
  },
  {
    id: "5",
    name: "Sasha Kim",
    email: "sasha@uni.edu",
    role: "ta",
    course: "Leadership Seminar B",
  },
  {
    id: "6",
    name: "Alex Johnson",
    email: "alex@uni.edu",
    role: "student",
    course: "Leadership Seminar A",
  },
  {
    id: "7",
    name: "Morgan Lee",
    email: "morgan@uni.edu",
    role: "student",
    course: "Leadership Seminar A",
  },
  {
    id: "8",
    name: "Chris Taylor",
    email: "admin@uni.edu",
    role: "admin",
    course: null,
  },
];

const roleColors = {
  student: "bg-primary/10 text-primary",
  ta: "bg-secondary/20 text-secondary",
  professor: "bg-emerald-100 text-emerald-700",
  admin: "bg-red-100 text-red-700",
};

export default function AdminPeople() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const filtered = MOCK_USERS.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "all" || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-display font-bold text-primary">People</h1>
        <p className="text-sm text-muted-foreground mt-1">
          All users across the platform
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 glass-card border-0"
          />
        </div>
        <Select value={roleFilter} onValueChange={setRoleFilter}>
          <SelectTrigger className="w-40 glass-card border-0">
            <SelectValue placeholder="Filter role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Roles</SelectItem>
            <SelectItem value="student">Students</SelectItem>
            <SelectItem value="ta">TAs</SelectItem>
            <SelectItem value="professor">Professors</SelectItem>
            <SelectItem value="admin">Admins</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <GlassCard hover={false} className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left text-xs font-medium text-muted-foreground p-4">
                  Name
                </th>
                <th className="text-left text-xs font-medium text-muted-foreground p-4">
                  Email
                </th>
                <th className="text-center text-xs font-medium text-muted-foreground p-4">
                  Role
                </th>
                <th className="text-left text-xs font-medium text-muted-foreground p-4">
                  Course
                </th>
                <th className="text-right text-xs font-medium text-muted-foreground p-4">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u, i) => (
                <motion.tr
                  key={u.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b border-border/30 last:border-0 hover:bg-muted/20 transition-colors"
                >
                  <td className="p-4 text-sm font-medium text-foreground">
                    {u.name}
                  </td>
                  <td className="p-4 text-sm text-muted-foreground">
                    {u.email}
                  </td>
                  <td className="p-4 text-center">
                    <Badge
                      className={`${roleColors[u.role]} text-xs capitalize`}
                    >
                      {u.role === "ta" ? "TA" : u.role}
                    </Badge>
                  </td>
                  <td className="p-4 text-sm text-muted-foreground">
                    {u.course || "—"}
                  </td>
                  <td className="p-4 text-right">
                    <Button size="sm" variant="ghost" className="text-xs">
                      <Shield className="w-3 h-3 mr-1" /> Manage
                    </Button>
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
