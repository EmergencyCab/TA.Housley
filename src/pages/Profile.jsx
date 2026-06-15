import React from "react";
import { useRole } from "@/context/RoleContext";
import GlassCard from "@/components/shared/GlassCard";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Mail, BookOpen, Shield } from "lucide-react";

export default function Profile() {
  const { user, currentRole } = useRole();
  const initials =
    user?.name
      ?.split(" ")
      .map((n) => n[0])
      .join("") || "?";

  const roleLabels = {
    student: "Student",
    ta: "Teaching Assistant",
    professor: "Professor",
    admin: "Administrator",
  };

  const roleColors = {
    student: "bg-primary/10 text-primary",
    ta: "bg-secondary/20 text-secondary",
    professor: "bg-emerald-100 text-emerald-700",
    admin: "bg-red-100 text-red-700",
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-display font-bold text-primary">Profile</h1>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <GlassCard hover={false} className="text-center py-10">
          <Avatar className="h-20 w-20 mx-auto ring-4 ring-primary/10">
            <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-display">
              {initials}
            </AvatarFallback>
          </Avatar>
          <h2 className="text-xl font-display font-bold text-foreground mt-4">
            {user?.name}
          </h2>
          <Badge className={`mt-2 ${roleColors[currentRole]}`}>
            <Shield className="w-3 h-3 mr-1" />
            {roleLabels[currentRole]}
          </Badge>
        </GlassCard>
      </motion.div>

      <GlassCard hover={false}>
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
            <Mail className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="text-sm font-medium">{user?.email}</p>
            </div>
          </div>
          {user?.course_name && (
            <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
              <BookOpen className="w-4 h-4 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Course</p>
                <p className="text-sm font-medium">{user?.course_name}</p>
              </div>
            </div>
          )}
          <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
            <Shield className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Role</p>
              <p className="text-sm font-medium">{roleLabels[currentRole]}</p>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
