import React from "react";
import { useNavigate } from "react-router-dom";
import { useRole } from "@/context/RoleContext";
import Logo from "@/components/shared/Logo";
import GlassCard from "@/components/shared/GlassCard";
import GuestGate from "@/components/shared/GuestGate";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

export default function GuestView() {
  const { switchRole } = useRole();
  const navigate = useNavigate();

  React.useEffect(() => {
    switchRole("guest");
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="glass-panel border-b sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <Logo size="sm" />
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/login")}
            >
              Log In
            </Button>
            <Button
              size="sm"
              className="bg-primary hover:bg-primary/90"
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6 uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5" />
            Sample Blog Post · Week 3 · Guest Preview
          </div>

          <GlassCard hover={false} className="p-8 md:p-10">
            <h1 className="text-3xl font-display font-bold text-primary mb-2">
              The Art of Servant Leadership
            </h1>
            <p className="text-sm text-muted-foreground mb-6">
              By Alex Johnson · Week 3 · Leadership Seminar A
            </p>
            <div className="prose prose-slate max-w-none text-foreground/80 leading-relaxed space-y-4">
              <p>
                Leadership is not about wielding authority, but about empowering
                others to reach their full potential. In this week's seminar, we
                explored the concept of servant leadership and how it transforms
                organizations from the inside out.
              </p>
              <p>
                Robert Greenleaf first coined the term "servant leader" in 1970,
                describing a philosophy where the leader's primary goal is to
                serve. This stands in stark contrast to the traditional top-down
                hierarchical model where power flows from the top.
              </p>
              <blockquote className="border-l-4 border-secondary pl-4 italic text-muted-foreground">
                "The servant-leader is servant first. It begins with the natural
                feeling that one wants to serve, to serve first." — Robert K.
                Greenleaf
              </blockquote>
              <p>
                What struck me most was how this philosophy connects to our
                daily lives as students. Every group project, every team
                meeting, every interaction is an opportunity to practice servant
                leadership...
              </p>
            </div>

            {/* Comment section - gated */}
            <div className="mt-8 pt-6 border-t border-border/50">
              <div className="flex items-center gap-2 mb-4">
                <MessageSquare className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium">Comments (3)</span>
              </div>

              <div className="space-y-3 mb-4">
                <div className="bg-muted/50 rounded-xl p-3">
                  <p className="text-xs font-medium text-foreground">
                    Jamie Rivera · TA
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Great analysis of Greenleaf's principles! How might you
                    apply this in a peer-mentoring context?
                  </p>
                </div>
                <div className="bg-muted/50 rounded-xl p-3">
                  <p className="text-xs font-medium text-foreground">
                    Morgan Lee · Student
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    I love the connection to group projects. I've been trying to
                    apply this in our study group.
                  </p>
                </div>
              </div>

              <GuestGate action="leave a comment">
                <Button variant="outline" className="w-full" disabled>
                  Sign in to comment
                </Button>
              </GuestGate>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
