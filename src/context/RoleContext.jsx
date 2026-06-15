import React, { createContext, useContext, useState, useEffect } from "react";

const RoleContext = createContext(null);

// Demo roles for guest browsing
const DEMO_ROLES = {
  student: {
    role: "student",
    name: "Alex Johnson",
    email: "alex@university.edu",
    course_id: "demo",
    course_name: "Leadership Seminar A",
  },
  ta: {
    role: "ta",
    name: "Jamie Rivera",
    email: "jamie@university.edu",
    course_id: "demo",
    course_name: "Leadership Seminar A",
  },
  professor: {
    role: "professor",
    name: "Dr. Sarah Chen",
    email: "chen@university.edu",
    course_id: "demo",
    course_name: "Leadership Seminar A",
  },
  admin: {
    role: "admin",
    name: "Chris Taylor",
    email: "admin@university.edu",
    course_id: null,
    course_name: null,
  },
};

export function RoleProvider({ children }) {
  const [currentRole, setCurrentRole] = useState(() => {
    const saved = localStorage.getItem("ta_housley_role");
    return saved || "guest";
  });

  const [isGuest, setIsGuest] = useState(() => currentRole === "guest");

  useEffect(() => {
    localStorage.setItem("ta_housley_role", currentRole);
    setIsGuest(currentRole === "guest");
  }, [currentRole]);

  const switchRole = (role) => {
    setCurrentRole(role);
  };

  const logout = () => {
    setCurrentRole("guest");
  };

  const user = currentRole !== "guest" ? DEMO_ROLES[currentRole] : null;

  return (
    <RoleContext.Provider
      value={{ currentRole, user, isGuest, switchRole, logout }}
    >
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used within RoleProvider");
  return ctx;
}
