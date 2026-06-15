import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Logo from "@/components/shared/Logo";
import { useRole } from "@/context/RoleContext";
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { switchRole } = useRole();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Demo login - route based on email pattern
    if (email.includes("admin")) {
      switchRole("admin");
      navigate("/admin/courses");
    } else if (email.includes("ta") || email.includes("assistant")) {
      switchRole("ta");
      navigate("/dashboard");
    } else if (email.includes("prof") || email.includes("dr")) {
      switchRole("professor");
      navigate("/dashboard");
    } else {
      switchRole("student");
      navigate("/dashboard");
    }
  };

  const handleDemoLogin = (role) => {
    switchRole(role);
    if (role === "admin") navigate("/admin/courses");
    else navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="glass-card rounded-3xl p-8 md:p-10">
          <div className="text-center mb-8">
            <Logo size="lg" />
            <h1 className="text-2xl font-display font-bold text-primary mt-4">
              Welcome Back
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Sign in to your account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@university.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 bg-white/50 border-border/50 focus:ring-2 focus:ring-secondary/30 focus:border-secondary"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 bg-white/50 border-border/50 focus:ring-2 focus:ring-secondary/30 focus:border-secondary pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
            <Button
              type="submit"
              className="w-full h-11 bg-primary hover:bg-primary/90 text-base font-medium"
            >
              Sign In
            </Button>
          </form>

          {/* Demo login buttons */}
          <div className="mt-6 pt-6 border-t border-border/50">
            <p className="text-xs text-muted-foreground text-center mb-3">
              Quick demo login
            </p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { role: "student", label: "Student" },
                { role: "ta", label: "TA" },
                { role: "professor", label: "Professor" },
                { role: "admin", label: "Admin" },
              ].map(({ role, label }) => (
                <Button
                  key={role}
                  variant="outline"
                  size="sm"
                  className="text-xs glass-card border-0"
                  onClick={() => handleDemoLogin(role)}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-primary font-medium hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
