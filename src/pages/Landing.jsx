import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Logo from "@/components/shared/Logo";
import { motion } from "framer-motion";
import {
  BookOpen,
  Users,
  CalendarCheck,
  FileText,
  ArrowRight,
} from "lucide-react";

const FEATURES = [
  {
    icon: CalendarCheck,
    title: "Attendance Tracking",
    desc: "One-tap roll call with automated warning flags",
  },
  {
    icon: FileText,
    title: "Blog & Paperwork",
    desc: "Rich editor for weekly submissions and reviews",
  },
  {
    icon: Users,
    title: "Role-Based Access",
    desc: "Students, TAs, Professors, and Admins",
  },
  {
    icon: BookOpen,
    title: "Course Management",
    desc: "Organize cohorts with complete oversight",
  },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Nav */}
      <nav className="glass-panel border-b sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Logo size="md" />
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" className="text-sm font-medium">
                Log In
              </Button>
            </Link>
            <Link to="/signup">
              <Button className="bg-primary hover:bg-primary/90 text-sm">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex-1 flex items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl text-center"
        >
          <div className="glass-card rounded-3xl p-10 md:p-14">
            <div className="flex justify-center">
              <Logo size="xl" showText={false} />
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary mt-6 leading-tight">
              TA.Housley
            </h1>
            <p className="text-muted-foreground mt-4 text-lg leading-relaxed max-w-lg mx-auto">
              A leadership-seminar course platform for attendance, blogs, and
              coursework
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-8 justify-center">
              <Link to="/signup">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 w-full sm:w-auto px-8 text-base"
                >
                  Sign Up
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto px-8 text-base border-primary/20 hover:bg-primary/5"
                >
                  Log In
                </Button>
              </Link>
            </div>

            <Link
              to="/guest"
              className="inline-block mt-5 text-sm text-muted-foreground hover:text-secondary transition-colors underline-offset-4 underline decoration-muted-foreground/30"
            >
              Continue as guest
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-display font-bold text-center text-primary mb-10">
            Platform Features
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="glass-card rounded-2xl p-6 text-center"
              >
                <div className="p-3 rounded-xl bg-primary/10 inline-block mb-3">
                  <f.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground text-sm">
                  {f.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-muted-foreground border-t border-border/50">
        © 2025 TA.Housley · Leadership Seminar Platform
      </footer>
    </div>
  );
}
