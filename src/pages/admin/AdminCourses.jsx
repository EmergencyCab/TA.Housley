import React, { useState } from "react";
import GlassCard from "@/components/shared/GlassCard";
import StatusBadge from "@/components/shared/StatusBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { motion } from "framer-motion";
import { Plus, BookOpen, Users, UserCheck } from "lucide-react";
import { toast } from "sonner";

const MOCK_COURSES = [
  {
    id: "1",
    name: "Leadership Seminar A",
    professor: "Dr. Sarah Chen",
    tas: ["Jamie Rivera", "Pat Nguyen"],
    students: 16,
    status: "active",
  },
  {
    id: "2",
    name: "Leadership Seminar B",
    professor: "Dr. Marcus Hall",
    tas: ["Sasha Kim"],
    students: 14,
    status: "active",
  },
  {
    id: "3",
    name: "Fall 2024 Cohort",
    professor: null,
    tas: [],
    students: 0,
    status: "active",
  },
];

export default function AdminCourses() {
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");

  const handleCreate = () => {
    toast.success(`Course "${newName}" created successfully`);
    setNewName("");
    setNewDesc("");
    setShowCreate(false);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-primary">
            Courses
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage all course cohorts
          </p>
        </div>
        <Button
          className="bg-primary hover:bg-primary/90"
          onClick={() => setShowCreate(true)}
        >
          <Plus className="w-4 h-4 mr-1" /> Create Course
        </Button>
      </div>

      <div className="space-y-3">
        {MOCK_COURSES.map((course, i) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <GlassCard className="p-5">
              <div className="flex flex-col sm:flex-row justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-primary" />
                    <h3 className="font-semibold text-foreground">
                      {course.name}
                    </h3>
                    <StatusBadge status={course.status} />
                  </div>
                  <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <UserCheck className="w-3.5 h-3.5" />
                      {course.professor || "No professor assigned"}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      {course.students} students
                    </span>
                  </div>
                  {course.tas.length > 0 && (
                    <div className="flex gap-1 flex-wrap">
                      {course.tas.map((ta) => (
                        <span
                          key={ta}
                          className="text-xs bg-secondary/10 text-secondary px-2 py-0.5 rounded-full"
                        >
                          {ta}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex items-start gap-2 shrink-0">
                  <Button size="sm" variant="outline" className="text-xs">
                    Assign Professor
                  </Button>
                  <Button size="sm" variant="outline" className="text-xs">
                    Assign TA
                  </Button>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent className="glass-card border-0">
          <DialogHeader>
            <DialogTitle className="font-display">
              Create New Course
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="space-y-2">
              <Label>Course Name</Label>
              <Input
                placeholder="e.g., Leadership Seminar C"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="bg-white/50 focus:ring-2 focus:ring-secondary/30"
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                placeholder="Optional description..."
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="bg-white/50 focus:ring-2 focus:ring-secondary/30"
              />
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowCreate(false)}
              >
                Cancel
              </Button>
              <Button
                className="flex-1 bg-primary hover:bg-primary/90"
                onClick={handleCreate}
              >
                Create
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
