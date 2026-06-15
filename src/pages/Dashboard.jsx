import React from "react";
import { useRole } from "@/context/RoleContext";
import StudentDashboard from "./student/StudentDashboard";
import TADashboard from "./ta/TADashboard";

export default function Dashboard() {
  const { currentRole } = useRole();

  if (currentRole === "ta" || currentRole === "professor") {
    return <TADashboard />;
  }

  return <StudentDashboard />;
}
